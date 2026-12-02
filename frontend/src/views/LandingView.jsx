import { useEffect, useState } from "react";
import BienvenidaCabecera from "../components/BienvenidaCabecera";
import BienvenidaPiePagina from "../components/BienvenidaPiePagina";
import { list as listarCharlas } from "../api/CharlaApi.js";
import { formatearDia, formatearHora } from "../utils/formatoFecha.js";
import imagenTech from "../assets/img/charlas/Imagen_Ref_Tech.avif";
import imagenSalud from "../assets/img/charlas/Imagen_Ref_Salud.avif";
import imagenBusiness from "../assets/img/charlas/Imagen_Ref_Buisness.avif";
import "./LandingView.css";

const categories = [
  {
    icon: "</>",
    title: "Desarrollo web",
    description: "Accesibilidad, programación y tecnologías web.",
  },
  {
    icon: "⬡",
    title: "Ciberseguridad",
    description: "Seguridad informática y protección de sistemas.",
  },
  {
    icon: "✺",
    title: "Inteligencia artificial",
    description: "IA generativa y aplicaciones prácticas.",
  },
  {
    icon: "▣",
    title: "Multiplataforma",
    description: "Desarrollo de aplicaciones y movilidad.",
  },
  {
    icon: "⌘",
    title: "Sistemas y redes",
    description: "Infraestructura, servidores y contenedores.",
  },
  {
    icon: "♡",
    title: "Salud y bienestar",
    description: "Innovación en salud y tecnología médica.",
  },
  {
    icon: "▱",
    title: "Business",
    description: "Estrategia, marketing y transformación digital.",
  },
];
const imagenesPorRama = {
  Tech: imagenTech,
  Salud: imagenSalud,
  Business: imagenBusiness,
};

function ArrowIcon() {
  return (
    <span className="home-arrow" aria-hidden="true">
      →
    </span>
  );
}

function TalkMeta({ icon, children }) {
  return (
    <span className="home-talk__meta">
      <span aria-hidden="true">{icon}</span>
      {children}
    </span>
  );
}

export default function Home() {
  const [charlas, setCharlas] = useState([]);
  const [cargandoCharlas, setCargandoCharlas] = useState(true);
  const [errorCharlas, setErrorCharlas] = useState(null);

  useEffect(() => {
    async function cargarCharlas() {
      try {
        const resultado = await listarCharlas();

        // Una charla de cada rama
        const ramas = ["Tech", "Salud", "Business"];

        const seleccionadas = ramas
          .map((rama) => resultado.find((charla) => charla.rama === rama))
          .filter(Boolean);

        setCharlas(seleccionadas);
      } catch (error) {
        console.error("Error cargando charlas destacadas:", error);
        setErrorCharlas("No se han podido cargar las charlas.");
      } finally {
        setCargandoCharlas(false);
      }
    }

    cargarCharlas();
  }, []);
  return (
    <>
      <BienvenidaCabecera />
      <main className="sab-home">
        <section className="home-hero">
          <div className="home-hero__content">
            <p className="home-eyebrow">JORNADAS TECNOLÓGICAS</p>
            <h1>
              SABITECH <span>2027</span>
            </h1>
            <h2>
              El futuro de la tecnología
              <br />
              comienza aquí.
            </h2>
            <p className="home-hero__description">
              Dos jornadas dedicadas a la innovación, el desarrollo y las nuevas
              tecnologías, con charlas impartidas por profesionales del sector.
            </p>
            <div className="home-hero__details">
              <span>
                <b aria-hidden="true">▦</b> 16 y 17 de febrero de 2027
              </span>
              <i />
              <span>
                <b aria-hidden="true">⌖</b> Jornadas organizadas por XTART
              </span>
            </div>
            <div className="home-hero__actions">
              <a className="home-button home-button--primary" href="/catalogo">
                Explorar las charlas <ArrowIcon />
              </a>
              <a className="home-button home-button--outline" href="/registro">
                Crear mi cuenta
              </a>
            </div>
          </div>
          <div
            className="home-hero__visual"
            role="img"
            aria-label="Auditorio durante una conferencia tecnológica"
          >
            <div className="home-hero__x" aria-hidden="true">
              X
            </div>
          </div>
        </section>

        <section className="home-section home-discover" id="sobre-sabitech">
          <div className="home-section__heading">
            <h2>
              ¿Qué encontrarás en <span>SABITECH?</span>
            </h2>
            <p>
              Un evento con una propuesta multidisciplinar, donde la tecnología
              se encuentra
              <br className="desktop-break" /> con la salud y el mundo
              empresarial.
            </p>
          </div>

          <div className="home-categories">
            {categories.map((category) => (
              <a
                className="home-category"
                href={`/catalogo?categoria=${encodeURIComponent(category.title)}`}
                key={category.title}
              >
                <span className="home-category__icon" aria-hidden="true">
                  {category.icon}
                </span>
                <span className="home-category__text">
                  <strong>{category.title}</strong>
                  <small>{category.description}</small>
                </span>
                <ArrowIcon />
              </a>
            ))}
          </div>
        </section>

        <section className="home-section home-featured" id="charlas-destacadas">
          <div className="home-section__topline">
            <div className="home-section__heading">
              <h2>Charlas destacadas</h2>
              <p>
                Descubre algunas de las charlas más esperadas
                <br className="desktop-break" /> de esta edición.
              </p>
            </div>
            <a
              className="home-button home-button--primary home-button--compact"
              href="/catalogo"
            >
              Ver todas las charlas <ArrowIcon />
            </a>
          </div>

          <div className="home-talks">
            {cargandoCharlas ? (
              <p className="home-talks__message">
                Cargando charlas destacadas...
              </p>
            ) : errorCharlas ? (
              <p className="home-talks__message home-talks__error">
                {errorCharlas}
              </p>
            ) : charlas.length === 0 ? (
              <p className="home-talks__message">
                Actualmente no hay charlas destacadas disponibles.
              </p>
            ) : (
              charlas.map((talk) => (
                <article className="home-talk" key={talk.id}>
                  {talk.url_imagen ? (
                    <img
                      className="home-talk__image"
                      src={imagenesPorRama[talk.rama] || talk.url_imagen}
                      alt={`Imagen de la charla ${talk.titulo}`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="home-talk__image home-talk__image--empty">
                      <span aria-hidden="true">✦</span>
                    </div>
                  )}

                  <div className="home-talk__body">
                    <span className="home-talk__category">{talk.rama}</span>

                    <h3>{talk.titulo}</h3>

                    <div className="home-talk__metadata">
                      <TalkMeta icon="▦">
                        {formatearDia(talk.fecha_hora_charla)} ·{" "}
                        {formatearHora(talk.fecha_hora_charla)}–
                        {formatearHora(talk.fecha_hora_fin)}
                      </TalkMeta>

                      <TalkMeta icon="⌖">{talk.nombre_sala}</TalkMeta>

                      <TalkMeta icon="♙">
                        {talk.nombre_ponente} {talk.apellidos_ponente}
                      </TalkMeta>
                    </div>

                    <div className="home-talk__bottom">
                      <a href="/catalogo" className="home-talk__more">
                        + Info
                      </a>

                      <span className="home-talk__availability">
                        {talk.plazas_libres > 0
                          ? `${talk.plazas_libres} plazas libres`
                          : "Completa"}
                      </span>

                      <a
                        href="/login"
                        className="home-button home-button--primary home-button--reserve"
                      >
                        Reservar plaza
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <section className="home-section home-steps">
          <div className="home-section__heading">
            <h2>¿Cómo participar?</h2>
            <p>Es muy sencillo. Sigue estos pasos y forma parte de SABITECH.</p>
          </div>
          <div className="home-steps__grid">
            <article className="home-step">
              <div className="home-step__icon" aria-hidden="true">
                ♙
              </div>
              <div className="home-step__copy">
                <span>1</span>
                <h3>Crea tu cuenta</h3>
                <p>Regístrate gratuitamente en SABITECH.</p>
              </div>
            </article>
            <article className="home-step">
              <div className="home-step__icon" aria-hidden="true">
                ▦
              </div>
              <div className="home-step__copy">
                <span>2</span>
                <h3>Reserva tus charlas</h3>
                <p>
                  Consulta el catálogo y elige las sesiones que te interesen.
                </p>
              </div>
            </article>
            <article className="home-step">
              <div className="home-step__icon" aria-hidden="true">
                ▦
              </div>
              <div className="home-step__copy">
                <span>3</span>
                <h3>Asiste a las jornadas</h3>
                <p>Accede con tu acreditación QR el día de cada charla.</p>
              </div>
            </article>
          </div>
        </section>
      </main>
      <BienvenidaPiePagina />
    </>
  );
}
