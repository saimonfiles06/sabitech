import { useEffect, useState } from "react";
import * as CharlaApi from "../../api/CharlaApi.js";
import { ApiError } from "../../api/ApiError.js";
import { Charla } from "../../models/Charla.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import { useTitulo } from "../../hooks/useTitulo.js";
import { formatearFecha, formatearHora } from "../../utils/formatoFecha.js";
import { CancelarCharlaModal } from "../../components/Admin/CancelarCharlaModal.jsx";
import "./AdminPanel.css";

const ESTADOS = {
  activa: "Activa",
  en_edicion: "En edición",
  finalizada: "Finalizada",
  cancelada: "Cancelada",
};

function mensajeDe(fallo) {
  if (!(fallo instanceof ApiError))
    return "No se puede conectar con el servidor.";
  if (fallo.isUnauthorized)
    return "Tu sesión ha caducado. Vuelve a iniciar sesión.";
  return fallo.message;
}

function AdminCharlasView() {
  useTitulo("Charlas");
  const { token } = useAuth();

  const [charlas, setCharlas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState(""); // "" = todos
  const [aCancelar, setACancelar] = useState(null); // charla que se está cancelando
  const [cancelando, setCancelando] = useState(false);

  useEffect(() => {
    async function cargar() {
      try {
        setCharlas(await CharlaApi.listAdmin(token));
      } catch (fallo) {
        setError(mensajeDe(fallo));
      } finally {
        setCargando(false);
      }
    }

    cargar();
  }, [token]);

  async function cancelar() {
    setError("");
    setCancelando(true);

    try {
      await CharlaApi.cancelar(aCancelar.id, token);

      // El servidor cancela también sus reservas confirmadas: se refleja en la lista
      setCharlas((lista) =>
        lista.map((c) =>
          c.id === aCancelar.id
            ? new Charla({
                ...c,
                estado: "cancelada",
                plazas_ocupadas: 0,
                plazas_libres: c.aforo,
              })
            : c,
        ),
      );
    } catch (fallo) {
      setError(mensajeDe(fallo));
    } finally {
      setCancelando(false);
      setACancelar(null);
    }
  }

  const texto = busqueda.trim().toLowerCase();
  const filtradas = charlas.filter(
    (c) =>
      (estado === "" || c.estado === estado) &&
      `${c.titulo} ${c.ponenteCompleto}`.toLowerCase().includes(texto),
  );

  return (
    <section>
      <h1>Charlas</h1>
      <p>{charlas.length} charlas en total</p>

      <div className="panel-filtros">
        <input
          type="search"
          className="panel-buscador"
          placeholder="Buscar por título o ponente"
          aria-label="Buscar charlas"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          className="panel-filtro-estado"
          aria-label="Filtrar por estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        >
          <option value="">Todos los estados</option>
          {Object.entries(ESTADOS).map(([valor, etiqueta]) => (
            <option key={valor} value={valor}>
              {etiqueta}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="panel-error" role="alert">
          {error}
        </p>
      )}

      {cargando ? (
        <p>Cargando charlas...</p>
      ) : (
        <div className="panel-lista-scroll">
          <table className="panel-tabla">
            <thead>
              <tr>
                <th>Título</th>
                <th>Rama</th>
                <th>Ponente</th>
                <th>Sala</th>
                <th>Fecha</th>
                <th>Plazas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((fila) => {
                // Una charla cancelada o finalizada ya no se puede cancelar
                const noCancelable =
                  fila.estado === "cancelada" || fila.estado === "finalizada";

                return (
                  <tr key={fila.id}>
                    <td data-titulo="Título">{fila.titulo}</td>
                    <td data-titulo="Rama">{fila.rama}</td>
                    <td data-titulo="Ponente">{fila.ponenteCompleto}</td>
                    <td data-titulo="Sala">{fila.nombre_sala}</td>
                    <td data-titulo="Fecha">
                      {formatearFecha(fila.fecha_hora_charla)}
                      {" – "}
                      {formatearHora(fila.fecha_hora_fin)}
                    </td>
                    <td data-titulo="Plazas">
                      {fila.plazas_ocupadas} / {fila.aforo}
                    </td>
                    <td data-titulo="Estado">
                      <span
                        className={`panel-estado panel-estado-${fila.estado}`}
                      >
                        {ESTADOS[fila.estado] ?? fila.estado}
                      </span>
                    </td>
                    <td data-titulo="Acciones">
                      <div className="panel-acciones">
                        <button
                          type="button"
                          className="panel-boton panel-boton-detalles"
                          disabled
                          aria-label={`Ver asistentes de ${fila.titulo}`}
                          title="Ver asistentes (próximamente)"
                        >
                          <i className="bi bi-people"></i>
                        </button>

                        <button
                          type="button"
                          className="panel-boton panel-boton-editar"
                          disabled
                          aria-label={`Editar ${fila.titulo}`}
                          title="Editar (próximamente)"
                        >
                          <i className="bi bi-pen"></i>
                        </button>

                        <button
                          type="button"
                          className="panel-boton panel-boton-peligro"
                          disabled={noCancelable}
                          aria-label={`Cancelar ${fila.titulo}`}
                          title="Cancelar charla"
                          onClick={() => setACancelar(fila)}
                        >
                          <i className="bi bi-x-circle"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!cargando && !error && filtradas.length === 0 && (
        <p>No hay charlas que coincidan.</p>
      )}

      <CancelarCharlaModal
        charla={aCancelar}
        cancelando={cancelando}
        onConfirmar={cancelar}
        onCerrar={() => setACancelar(null)}
      />
    </section>
  );
}

export default AdminCharlasView;
