import { useEffect, useState } from "react";
import * as UsuarioApi from "../../api/UsuarioApi.js";
import { ApiError } from "../../api/ApiError.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import { useTitulo } from "../../hooks/useTitulo.js";
import { ConfirmarBorradoModal } from "../../components/Admin/ConfirmarBorradoModal.jsx";
import "./AdminPanel.css";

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
  const [aBorrar, setABorrar] = useState(null); // usuario pendiente de confirmar
  const [borrando, setBorrando] = useState(false);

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

  async function borrar() {
    setError("");
    setBorrando(true);

    try {
      await UsuarioApi.borrar(aBorrar.id, token);
      setUsuarios((lista) => lista.filter((u) => u.id !== aBorrar.id));
    } catch (fallo) {
      setError(mensajeDe(fallo));
    } finally {
      setBorrando(false);
      setABorrar(null);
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
              // No puedes borrarte a ti mismo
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
                    <div className="panel-acciones">
                      {/* TODO: abrir los detalles del usuario */}
                      <button
                        type="button"
                        className="panel-boton panel-boton-detalles"
                        aria-label={`Ver detalles de ${fila.nombreCompleto}`}
                        title="Ver detalles"
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                      {/* TODO: abrir la edición del usuario */}
                      <button
                        type="button"
                        className="panel-boton panel-boton-editar"
                        aria-label={`Editar a ${fila.nombreCompleto}`}
                        title="Editar"
                      >
                        <i className="bi bi-pen"></i>
                      </button>
                      <button
                        type="button"
                        className="panel-boton panel-boton-peligro"
                        disabled={soyYo}
                        aria-label={`Borrar a ${fila.nombreCompleto}`}
                        title="Borrar"
                        onClick={() => setABorrar(fila)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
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

      <ConfirmarBorradoModal
        usuario={aBorrar}
        borrando={borrando}
        onConfirmar={borrar}
        onCerrar={() => setABorrar(null)}
      />
    </section>
  );
}

export default AdminUsuariosView;
