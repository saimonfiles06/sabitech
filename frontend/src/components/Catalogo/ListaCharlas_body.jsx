import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { list as listarCharlas } from "../../api/CharlaApi.js";
import { listarDeUsuario, reservar } from "../../api/ReservaApi.js";
import { ApiError } from "../../api/ApiError.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import { formatearPartesDia } from "../../utils/formatoFecha.js";
import TarjetaCharla from "./TarjetaCharla.jsx";
import CharlaInfoModal from "./CharlaInfoModal.jsx";
import "./ListaCharlas_body.css";

// Ramas del catálogo (coinciden con el enum de la tabla charlas)
const RAMAS = ["Tech", "Salud", "Business"];

// Agrupa las charlas por día: "2026-11-20 10:00:00" -> "2026-11-20"
// Devuelve [{ dia, tarjetas: [{ charla, index }] }] ordenado por fecha.
function agruparPorDia(charlas) {
  const ordenadas = [...charlas].sort((a, b) =>
    a.fecha_hora_charla.localeCompare(b.fecha_hora_charla),
  );

  const grupos = [];

  ordenadas.forEach((charla, index) => {
    const dia = charla.fecha_hora_charla.slice(0, 10);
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

function ListaCharlas_Body() {
  const [charlas, setCharlas] = useState([]);
  const [idsReservadas, setIdsReservadas] = useState(new Set());
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [idCharlaEnProceso, setIdCharlaEnProceso] = useState(null);
  const [aviso, setAviso] = useState(null); // { tipo, texto }
  const [charlaInfo, setCharlaInfo] = useState(null); // charla del modal "+ Info"
  const { usuario, token } = useAuth();
  const navegar = useNavigate();
  const [ramaSeleccionada, setRamaSeleccionada] = useState("todas");

  // Catálogo de charlas (para todo el mundo)
  useEffect(() => {
    async function cargarDatos() {
      try {
        const rama =
          ramaSeleccionada === "todas" ? undefined : ramaSeleccionada;
        const listaCharlas = await listarCharlas(rama);
        setCharlas(listaCharlas);
      } catch (e) {
        setError("No se han podido cargar los datos.");
        console.error(e);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, [ramaSeleccionada]);

  // Charlas que ya tiene reservadas el usuario (solo si hay sesión)
  useEffect(() => {
    if (!usuario) return;

    async function cargarReservas() {
      try {
        const reservadas = await listarDeUsuario(usuario.id, token);
        setIdsReservadas(new Set(reservadas.map((charla) => charla.id)));
      } catch (e) {
        // Si falla, el catálogo se sigue viendo; el servidor impide reservar dos veces
        console.error(e);
      }
    }

    cargarReservas();
  }, [usuario, token]);

  async function reservarCharla(idCharla) {
    // Sin sesión no se puede reservar: se lleva al login
    if (!usuario) {
      navegar("/login");
      return;
    }

    setIdCharlaEnProceso(idCharla);
    setAviso(null);

    try {
      const respuesta = await reservar(idCharla, token);
      setIdsReservadas((anteriores) => new Set(anteriores).add(idCharla));
      setAviso({ tipo: "exito", texto: respuesta.message });
    } catch (e) {
      const texto =
        e instanceof ApiError && e.status === 401
          ? "Tu sesión ha caducado. Vuelve a iniciar sesión."
          : e instanceof ApiError
            ? e.message
            : "No se ha podido reservar la plaza.";
      setAviso({ tipo: "error", texto });
    } finally {
      setIdCharlaEnProceso(null);
    }
  }

  // Reserva desde el modal: al terminar se cierra para que se vea el aviso
  // de éxito o error, que se muestra en la página (detrás del modal)
  async function reservarDesdeModal(idCharla) {
    await reservarCharla(idCharla);
    setCharlaInfo(null);
  }

  const grupos = agruparPorDia(charlas);
  const idsMostradas = usuario ? idsReservadas : new Set();

  return (
    <main className="inicio">
      {cargando ? (
        <p className="inicio-mensaje">Cargando...</p>
      ) : error ? (
        <p className="inicio-mensaje inicio-error">{error}</p>
      ) : (
        <>
          {/* Mensaje de éxito o error de la reserva */}
          {aviso && (
            <p
              className={`inicio-aviso inicio-aviso-${aviso.tipo}`}
              role="status"
            >
              {aviso.texto}
            </p>
          )}

          <section className="inicio-bloque">
            {/* CABECERA DEL CATÁLOGO */}
            <div className="catalogo-cabecera">
              <div className="catalogo-titulos">
                <h1>Catálogo de charlas</h1>
                <h2>
                  {grupos.length} {grupos.length === 1 ? "día" : "días"} de
                  charlas
                </h2>
              </div>

              <div className="catalogo-filtro">
                <label htmlFor="filtro-rama" className="catalogo-filtro-label">
                  Filtrar por rama
                </label>

                <select
                  id="filtro-rama"
                  className="catalogo-filtro-select"
                  defaultValue={ramaSeleccionada}
                  onChange={(e) => setRamaSeleccionada(e.target.value)}
                >
                  <option value="todas">Todas las ramas</option>
                  {RAMAS.map((rama) => (
                    <option key={rama} value={rama}>
                      {rama}
                    </option>
                  ))}
                </select>

                <p className="catalogo-filtro-contador">
                  {charlas.length} {charlas.length === 1 ? "charla" : "charlas"}
                </p>
              </div>
            </div>

            {/* LISTADO DE CHARLAS AGRUPADO POR DÍAS */}
            {charlas.length > 0 ? (
              grupos.map(({ dia, tarjetas }) => {
                const partes = formatearPartesDia(dia);

                return (
                  <section key={dia} className="grupo-dia">
                    <h3 className="grupo-dia-titulo">
                      <span className="grupo-dia-numero">{partes.numero}</span>
                      <span className="grupo-dia-semana">
                        {partes.diaSemana}
                      </span>
                      <span className="grupo-dia-mes">{partes.mesAnio}</span>
                    </h3>

                    <div className="lista-charlas">
                      {tarjetas.map(({ charla, index }) => (
                        <TarjetaCharla
                          key={charla.id}
                          charla={charla}
                          index={index}
                          yaReservada={idsMostradas.has(charla.id)}
                          reservando={idCharlaEnProceso === charla.id}
                          onReservar={reservarCharla}
                          onInfo={setCharlaInfo}
                        />
                      ))}
                    </div>
                  </section>
                );
              })
            ) : (
              /* SIN CHARLAS */
              <div className="inicio-sin-charlas">
                <i className="bi bi-calendar2-event"></i>

                <h3>No hay charlas disponibles</h3>

                <p>Cuando se publiquen nuevas charlas aparecerán aquí.</p>
              </div>
            )}
          </section>
        </>
      )}

      {/* MODAL "+ INFO": null = cerrado */}
      <CharlaInfoModal
        charla={charlaInfo}
        yaReservada={charlaInfo ? idsMostradas.has(charlaInfo.id) : false}
        reservando={charlaInfo ? idCharlaEnProceso === charlaInfo.id : false}
        onReservar={reservarDesdeModal}
        onCerrar={() => setCharlaInfo(null)}
      />
    </main>
  );
}

export default ListaCharlas_Body;
