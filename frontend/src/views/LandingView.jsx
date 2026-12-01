import BienvenidaCabecera from "../components/BienvenidaCabecera";
import BienvenidaPiePagina from "../components/BienvenidaPiePagina";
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

const featuredTalks = [
  {
    category: "DESARROLLO WEB",
    title: "Accesibilidad web más allá del contraste",
    date: "Mar 16 feb · 10:00–11:00",
    room: "Aula Magna",
    speaker: "Laura Gómez",
    availability: "34 de 80 libres",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
  },
  {
    category: "INTELIGENCIA ARTIFICIAL",
    title: "IA generativa en el día a día de un programador",
    date: "Mar 16 feb · 13:00–14:00",
    room: "Aula Magna",
    speaker: "Marta Herrero",
    availability: "Últimas 12 plazas",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=700&q=85",
  },
  {
    category: "SALUD Y BIENESTAR",
    title: "Tecnología y salud: innovación al servicio de las personas",
    date: "Mié 17 feb · 11:30–12:30",
    room: "Sala 1",
    speaker: "Ponente por confirmar",
    availability: "Plazas disponibles",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=85",
  },
];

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
            {featuredTalks.map((talk) => (
              <article className="home-talk" key={talk.title}>
                <img
                  className="home-talk__image"
                  src={talk.image}
                  alt=""
                  loading="lazy"
                />
                <div className="home-talk__body">
                  <span className="home-talk__category">{talk.category}</span>
                  <h3>{talk.title}</h3>
                  <div className="home-talk__metadata">
                    <TalkMeta icon="▦">{talk.date}</TalkMeta>
                    <TalkMeta icon="⌖">{talk.room}</TalkMeta>
                    <TalkMeta icon="♙">{talk.speaker}</TalkMeta>
                  </div>
                  <div className="home-talk__bottom">
                    <a href="/catalogo" className="home-talk__more">
                      + Info
                    </a>
                    <span className="home-talk__availability">
                      {talk.availability}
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
            ))}
          </div>
          <p className="home-demo-note">
            Las charlas mostradas son ejemplos de presentación. Sustituye estos
            datos por los registros reales del catálogo.
          </p>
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
