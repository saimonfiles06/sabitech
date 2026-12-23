import { useEffect, useRef, useState } from "react";
import { ApiError } from "../../api/ApiError.js";
import { reservasDeUsuario } from "../../api/ReservaApi.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import { formatearDia, formatearHora } from "../../utils/formatoFecha.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ReservasUsuarioModal.css";

const ESTADOS = { confirmada: "Confirmada", cancelada: "Cancelada" };

/**
 * Pop-up con las reservas de un usuario. Carga los datos al abrirse, así que
 * se monta solo cuando hay un usuario seleccionado.
 */
export function ReservasUsuarioModal({ usuario, onCerrar }) {
  const { token } = useAuth();
  const dialogoRef = useRef(null);

  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (dialogo && !dialogo.open) dialogo.showModal();
  }, []);

  useEffect(() => {
    let activo = true; // evita actualizar el estado si el pop-up ya se cerró

    async function cargar() {
      try {
        const lista = await reservasDeUsuario(usuario.id, token);
        if (activo) setReservas(lista);
      } catch (fallo) {
        if (!activo) return;
        setError(
          fallo instanceof ApiError
            ? fallo.message
            : "No se puede conectar con el servidor.",
        );
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, [usuario.id, token]);

  return (
    <dialog
      ref={dialogoRef}
      className="modal-reservas"
      aria-labelledby="modal-reservas-titulo"
      onClose={onCerrar}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current) onCerrar();
      }}
    >
      <div className="modal-reservas-contenido">
        <h2 id="modal-reservas-titulo">Reservas de {usuario.nombreCompleto}</h2>

        <div className="modal-reservas-lista" aria-live="polite">
          {cargando ? (
            <p>Cargando reservas...</p>
          ) : error ? (
            <p className="modal-reservas-error" role="alert">
              {error}
            </p>
          ) : reservas.length === 0 ? (
            <p>Este usuario no tiene reservas.</p>
          ) : (
            <ul>
              {reservas.map((reserva) => (
                <li key={reserva.id} className="modal-reservas-item">
                  <div className="modal-reservas-cabecera">
                    <h3>{reserva.charla.titulo}</h3>
                    <span
                      className={`modal-reservas-estado modal-reservas-estado-${reserva.estado}`}
                    >
                      {ESTADOS[reserva.estado] ?? reserva.estado}
                    </span>
                  </div>

                  <p>
                    <i className="bi bi-calendar-event" aria-hidden="true"></i>
                    {formatearDia(reserva.charla.fecha_hora_charla)}
                  </p>
                  <p>
                    <i className="bi bi-clock" aria-hidden="true"></i>
                    {formatearHora(reserva.charla.fecha_hora_charla)}
                    {" – "}
                    {formatearHora(reserva.charla.fecha_hora_fin)}
                  </p>
                  <p>
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                    {reserva.charla.nombre_sala}
                  </p>
                  {reserva.horaEntrada && (
                    <p>
                      <i
                        className="bi bi-box-arrow-in-right"
                        aria-hidden="true"
                      ></i>
                      Entró a las {formatearHora(reserva.horaEntrada)}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          className="modal-reservas-cerrar"
          onClick={onCerrar}
        >
          Cerrar
        </button>
      </div>
    </dialog>
  );
}
