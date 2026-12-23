import { formatearHora } from "../../utils/formatoFecha.js";
import { estadoPlazas, textoBotonReserva } from "../../utils/plazasCharla.js";
import "./TarjetaCharla.css";

// Clase CSS del aviso de plazas según el nivel
const CLASE_PLAZAS = {
  libres: "plazas-libres",
  ultimas: "plazas-ultimas",
  completa: "plazas-completa",
};

function TarjetaCharla({
  charla,
  index,
  yaReservada,
  reservando,
  onReservar,
  onInfo,
}) {
  const { completa, nivel, texto: textoPlazas } = estadoPlazas(charla);
  const clasePlazas = CLASE_PLAZAS[nivel];
  const textoBoton = textoBotonReserva({ completa, reservando, yaReservada });

  return (
    <article className="charla-fila" style={{ "--retraso": `${index * 70}ms` }}>
      {/* IZQUIERDA: HORA (sin fondo ni borde) */}
      <div className="tarjeta-charla-hora">
        <strong className="hora-inicio">
          {formatearHora(charla.fecha_hora_charla)}
        </strong>
        <span className="hora-fin">
          hasta {formatearHora(charla.fecha_hora_fin)}
        </span>
      </div>

      {/* CAJA: lleva el borde y el fondo blanco */}
      <div className="tarjeta-charla-caja">
        {/* IMAGEN */}
        <div className="tarjeta-charla-imagen">
          {charla.url_imagen && (
            <img
              src={charla.url_imagen}
              alt=""
              aria-hidden="true"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>

        {/* DATOS Y BOTONES */}
        <div className="tarjeta-charla-cuerpo">
          {/* Rama: Salud, Business o Tech -> clase salud, business o tech */}
          <span className={`charla-rama ${charla.rama?.toLowerCase()}`}>
            {charla.rama}
          </span>

          <h3 className="charla-titulo">{charla.titulo}</h3>

          <p className="sala-charla">{charla.nombre_sala}</p>

          <p className="ponente-charla">
            <strong>
              {charla.nombre_ponente} {charla.apellidos_ponente} {" · "}
            </strong>
            {charla.especialidad_ponente || "Ponente sin especialidad"}
          </p>

          <p className="charla-resumen">{charla.resumen_contenido}</p>

          <div className="tarjeta-charla-pie">
            <button
              type="button"
              className="boton-info-charla"
              onClick={() => onInfo(charla)}
            >
              + Info
            </button>

            <span className={clasePlazas}>{textoPlazas}</span>

            <button
              type="button"
              className="charla-boton-reservar"
              onClick={() => onReservar(charla.id)}
              disabled={completa || yaReservada || reservando}
            >
              {textoBoton}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TarjetaCharla;
