import { useEffect, useRef } from "react";
import { formatearDia, formatearHora } from "../../utils/formatoFecha.js";
import { estadoPlazas, textoBotonReserva } from "../../utils/plazasCharla.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./CharlaInfoModal.css";

/**
 * Modal con los datos de una charla (botón "+ Info" de la tarjeta).
 * Usa <dialog>: se cierra con Esc y devuelve el foco.
 * `charla` es la charla a mostrar; null = cerrado.
 */
export function CharlaInfoModal({
  charla,
  yaReservada,
  reservando,
  onReservar,
  onCerrar,
}) {
  const dialogoRef = useRef(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    if (charla && !dialogo.open) dialogo.showModal();
    if (!charla && dialogo.open) dialogo.close();
  }, [charla]);

  const tieneEspecialidad = Boolean(
    charla?.especialidad_ponente || "Ponente sin especialidad",
  );
  // {charla.especialidad_ponente || "Ponente sin especialidad"}
  const plazas = charla ? estadoPlazas(charla) : null;

  return (
    <dialog
      ref={dialogoRef}
      className="modal-info"
      aria-labelledby="modal-info-titulo"
      onClose={onCerrar}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current) onCerrar();
      }}
    >
      {charla && (
        <div className="modal-info-contenido">
          <button
            type="button"
            className="modal-info-cerrar"
            onClick={onCerrar}
            aria-label="Cerrar"
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>

          {/* ZONA CON SCROLL */}
          <div className="modal-info-scroll">
            {charla.url_imagen && (
              <div className="modal-info-imagen">
                <img
                  src={charla.url_imagen}
                  alt=""
                  aria-hidden="true"
                  onError={(e) => {
                    e.currentTarget.parentElement.style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="modal-info-cuerpo">
              <span className={`charla-rama ${charla.rama?.toLowerCase()}`}>
                {charla.rama}
              </span>

              <h2 id="modal-info-titulo">{charla.titulo}</h2>

              <dl className="modal-info-datos">
                <div>
                  <dt>Fecha</dt>
                  <dd className="modal-info-dia">
                    {formatearDia(charla.fecha_hora_charla)}
                  </dd>
                </div>

                <div>
                  <dt>Horario</dt>
                  <dd>
                    {formatearHora(charla.fecha_hora_charla)} -{" "}
                    {formatearHora(charla.fecha_hora_fin)}
                  </dd>
                </div>

                <div>
                  <dt>Apertura de puertas</dt>
                  <dd>{formatearHora(charla.fecha_hora_entrada)}</dd>
                </div>

                <div>
                  <dt>Sala</dt>
                  <dd>{charla.nombre_sala}</dd>
                </div>

                <div>
                  <dt>Ponente</dt>
                  <dd>
                    {charla.nombre_ponente} {charla.apellidos_ponente}
                  </dd>
                </div>

                {tieneEspecialidad && (
                  <div>
                    <dt>Especialidad ponente</dt>
                    <dd>
                      {charla.especialidad_ponente ||
                        "Ponente sin especialidad"}
                    </dd>
                  </div>
                )}

                <div>
                  <dt>Plazas</dt>
                  <dd className={`modal-info-plazas-${plazas.nivel}`}>
                    {plazas.texto}
                  </dd>
                </div>
              </dl>

              {charla.resumen_contenido && (
                <section className="modal-info-seccion">
                  <h3>Resumen</h3>
                  <p>{charla.resumen_contenido}</p>
                </section>
              )}

              {charla.contenido && (
                <section className="modal-info-seccion">
                  <h3>Contenido</h3>
                  <p>{charla.contenido}</p>
                </section>
              )}
            </div>
          </div>

          {/* FOOTER: siempre visible debajo del contenido */}
          <footer className="modal-info-footer">
            <button
              type="button"
              className="charla-boton-reservar"
              onClick={() => onReservar(charla.id)}
              disabled={plazas.completa || yaReservada || reservando}
            >
              {textoBotonReserva({
                completa: plazas.completa,
                reservando,
                yaReservada,
              })}
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}

export default CharlaInfoModal;
