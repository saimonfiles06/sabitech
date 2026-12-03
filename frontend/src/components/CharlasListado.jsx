import CatalogoCabecera from "./CatalogoCabecera.jsx";
import EstadoVacioCharlas from "./EstadoVacioCharlas.jsx";
import { formatearPartesDia } from "../utils/formatoFecha.js";
import "./CharlasListado.css";
import TarjetaCharla from "./TarjetaCharla.jsx";

// Agrupa las charlas por día: "2026-11-20 10:00:00" -> "2026-11-20"
// Devuelve [{ dia, tarjetas: [{ charla, index }] }] ordenado por fecha.
// Las charlas sin fecha van al final, en un grupo sin título (dia = "").
function agruparPorDia(charlas) {
  const ordenadas = [...charlas].sort((a, b) =>
    (a.fecha_hora_charla || "\uFFFF").localeCompare(
      b.fecha_hora_charla || "\uFFFF",
    ),
  );

  const grupos = [];

  ordenadas.forEach((charla, index) => {
    const dia = charla.fecha_hora_charla?.slice(0, 10) ?? "";
    let grupo = grupos.find((g) => g.dia === dia);

    if (!grupo) {
      grupo = { dia, tarjetas: [] };
      grupos.push(grupo);
    }

    // index global: mantiene el retraso escalonado de la animación
    grupo.tarjetas.push({ charla, index });
  });

  return grupos;
}

function CharlasListado({
  charlas,
  idsReservadas,
  idCharlaEnProceso,
  onReservar,
}) {
  const grupos = agruparPorDia(charlas);
  const numeroDias = grupos.filter((grupo) => grupo.dia).length;

  return (
    <section className="inicio-bloque">
      {/* CABECERA DEL CATÁLOGO */}
      <CatalogoCabecera
        numeroDias={numeroDias}
        numeroCharlas={charlas.length}
      />

      {/* LISTADO DE CHARLAS AGRUPADO POR DÍAS */}
      {charlas.length > 0 ? (
        grupos.map(({ dia, tarjetas }) => {
          const partes = formatearPartesDia(dia);

          return (
            <section key={dia || "sin-fecha"} className="grupo-dia">
              {partes && (
                <h3 className="grupo-dia-titulo">
                  <span className="grupo-dia-numero">{partes.numero}</span>
                  <span className="grupo-dia-semana">{partes.diaSemana}</span>
                  <span className="grupo-dia-mes">{partes.mesAnio}</span>
                </h3>
              )}

              <div className="lista-charlas">
                {tarjetas.map(({ charla, index }) => (
                  <TarjetaCharla
                    key={charla.id}
                    charla={charla}
                    index={index}
                    yaReservada={idsReservadas.has(charla.id)}
                    reservando={idCharlaEnProceso === charla.id}
                    onReservar={onReservar}
                  />
                ))}
              </div>
            </section>
          );
        })
      ) : (
        <EstadoVacioCharlas />
      )}
    </section>
  );
}

export default CharlasListado;
