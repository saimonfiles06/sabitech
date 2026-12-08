import { formatearHora } from "../../utils/formatoFecha.js";
import "./TarjetaCharla.css";

// Por debajo de este porcentaje de plazas libres se avisa con "Últimas N plazas"
const PORCENTAJE_ULTIMAS_PLAZAS = 0.15;

function TarjetaCharla({ charla, index, yaReservada, reservando, onReservar }) {
  const { plazas_libres, aforo } = charla;

  const completa = plazas_libres === 0;
  const ultimasPlazas =
    !completa && plazas_libres <= aforo * PORCENTAJE_ULTIMAS_PLAZAS;

  // Texto y clase del aviso de plazas
  let textoPlazas = `${plazas_libres} de ${aforo} libres`;
  let clasePlazas = "plazas-libres";

  if (completa) {
    textoPlazas = "Sin plazas disponibles";
    clasePlazas = "plazas-completa";
  } else if (ultimasPlazas) {
    textoPlazas = `Últimas ${plazas_libres} plazas`;
    clasePlazas = "plazas-ultimas";
  }

  // Texto del botón de reserva
  let textoBoton = "Reservar plaza";
  if (completa) textoBoton = "Completa";
  if (reservando) textoBoton = "Reservando...";
  if (yaReservada) textoBoton = "Plaza reservada";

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
              {charla.nombre_ponente} {charla.apellidos_ponente}
            </strong>
            - Especialidad del ponente
          </p>

          <p className="charla-resumen">{charla.resumen_contenido}</p>

          <div className="tarjeta-charla-pie">
            <button type="button" className="boton-info-charla">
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
