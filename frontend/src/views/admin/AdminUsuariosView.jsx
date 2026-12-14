import { useEffect, useState } from "react";
import * as UsuarioApi from "../../api/UsuarioApi.js";
import { ApiError } from "../../api/ApiError.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import { useTitulo } from "../../hooks/useTitulo.js";
import { User } from "../../models/User.js";
import "./AdminPanel.css";

const ROLES = ["usuario", "ponente", "supervisor", "administrador"];

function mensajeDe(fallo) {
  if (!(fallo instanceof ApiError))
    return "No se puede conectar con el servidor.";
  if (fallo.isUnauthorized)
    return "Tu sesión ha caducado. Vuelve a iniciar sesión.";
  return fallo.message;
}

function AdminUsuariosView() {
  useTitulo("Usuarios");
  const { usuario, token } = useAuth();

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        setUsuarios(await UsuarioApi.list(token));
      } catch (fallo) {
        setError(mensajeDe(fallo));
      } finally {
        setCargando(false);
      }
    }

    cargar();
  }, [token]);

  async function cambiarRol(fila, rol) {
    if (
      !window.confirm(`¿Cambiar el rol de ${fila.nombreCompleto} a "${rol}"?`)
    )
      return;
    setError("");

    try {
      await UsuarioApi.cambiarRol(fila.id, rol, token);
      setUsuarios((lista) =>
        lista.map((u) => (u.id === fila.id ? new User({ ...u, rol }) : u)),
      );
    } catch (fallo) {
      setError(mensajeDe(fallo));
    }
  }

  async function borrar(fila) {
    if (
      !window.confirm(`¿Borrar a ${fila.nombreCompleto}? No se puede deshacer.`)
    )
      return;
    setError("");

    try {
      await UsuarioApi.borrar(fila.id, token);
      setUsuarios((lista) => lista.filter((u) => u.id !== fila.id));
    } catch (fallo) {
      setError(mensajeDe(fallo));
    }
  }

  const texto = busqueda.trim().toLowerCase();
  const filtrados = usuarios.filter((u) =>
    `${u.nombreCompleto} ${u.correo}`.toLowerCase().includes(texto),
  );

  return (
    <section>
      <h1>Usuarios</h1>
      <p>{usuarios.length} usuarios registrados</p>

      <input
        type="search"
        className="panel-buscador"
        placeholder="Buscar por nombre o correo"
        aria-label="Buscar usuarios"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {error && (
        <p className="panel-error" role="alert">
          {error}
        </p>
      )}

      {cargando ? (
        <p>Cargando usuarios...</p>
      ) : (
        <table className="panel-tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Verificado</th>
              <th>Reservas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((fila) => {
              // No puedes quitarte el rol ni borrarte a ti mismo
              const soyYo = fila.id === usuario.id;

              return (
                <tr key={fila.id}>
                  <td data-titulo="Nombre">{fila.nombreCompleto}</td>
                  <td data-titulo="Correo">{fila.correo}</td>
                  <td data-titulo="Rol">{fila.rol}</td>
                  <td data-titulo="Verificado">
                    {fila.correo_confirmado ? "Sí" : "No"}
                  </td>
                  <td data-titulo="Reservas">{fila.numero_reservas}</td>
                  <td data-titulo="Acciones">
                    <button
                      type="button"
                      className="panel-boton panel-boton-detalles"
                      disabled={soyYo}
                      onClick={() => borrar(fila)}
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                    <button
                      type="button"
                      className="panel-boton panel-boton-editar"
                      disabled={soyYo}
                      onClick={() => borrar(fila)}
                    >
                      <i class="bi bi-pen"></i>
                    </button>
                    <button
                      type="button"
                      className="panel-boton panel-boton-peligro"
                      disabled={soyYo}
                      onClick={() => borrar(fila)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {!cargando && !error && filtrados.length === 0 && (
        <p>No hay usuarios que coincidan.</p>
      )}
    </section>
  );
}

export default AdminUsuariosView;
