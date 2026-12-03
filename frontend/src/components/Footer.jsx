import { Link } from "react-router-dom";
import "./Footer.css";
import "bootstrap-icons/font/bootstrap-icons.css";

/* ---------------------------------------------------
   DATOS EDITABLES (cámbialos aquí, no en el JSX)
--------------------------------------------------- */
const FECHA_INICIO = "1 de diciembre de 2026"; // TODO: fecha real
const FECHA_FIN = "2 de diciembre de 2026"; // TODO: fecha real

const CONTACTO = {
  email: "info@xtart.es", // TODO
  telefono: "+34 900 000 000", // TODO
  direccion: "San Vicente Mártir, 148, 46007 Valencia",
};

// Abre Google Maps con la dirección buscada (se genera sola a partir de CONTACTO.direccion)
const URL_UBICACION = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CONTACTO.direccion,
)}`;

// Logos en frontend/public/ (si aún no existen, se muestra el texto alternativo)
const LOGO_XTART = "/logo_xtart.png";
const LOGO_DESARROLLADORA = "/favicon-synapseIQ.svg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        {/* COLUMNA 1: Xtart y fechas */}
        <section className="footer-columna" aria-label="Xtart y fechas">
          <img
            src={LOGO_XTART}
            alt="Logo Xtart"
            className="footer-logo-xtart"
          />

          <ul className="footer-fechas">
            <li>
              <i className="bi bi-calendar-event" aria-hidden="true"></i>
              <div>
                <span className="footer-etiqueta">Inicio de las jornadas</span>
                <strong>{FECHA_INICIO}</strong>
              </div>
            </li>
            <li>
              <i className="bi bi-calendar-check" aria-hidden="true"></i>
              <div>
                <span className="footer-etiqueta">Fin de las jornadas</span>
                <strong>{FECHA_FIN}</strong>
              </div>
            </li>
          </ul>
        </section>

        {/* COLUMNA 2: contacto */}
        <section className="footer-columna" aria-label="Contacto">
          <h2 className="footer-titulo">Contacto</h2>

          <ul className="footer-lista">
            <li>
              <i className="bi bi-envelope" aria-hidden="true"></i>
              <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
            </li>
            <li>
              <i className="bi bi-telephone" aria-hidden="true"></i>
              <a href={`tel:${CONTACTO.telefono.replace(/\s/g, "")}`}>
                {CONTACTO.telefono}
              </a>
            </li>
            <li>
              <i className="bi bi-geo-alt" aria-hidden="true"></i>
              <a
                href={URL_UBICACION}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${CONTACTO.direccion} (se abre en Google Maps en una pestaña nueva)`}
              >
                {CONTACTO.direccion}
              </a>
            </li>
          </ul>
        </section>

        {/* COLUMNA 3: información */}
        <nav className="footer-columna" aria-label="Información legal">
          <h2 className="footer-titulo">Información</h2>

          <ul className="footer-lista">
            <li>
              <Link to="/accesibilidad">Accesibilidad</Link>
            </li>
            <li>
              <Link to="/politica-privacidad">Política de privacidad</Link>
            </li>
            <li>
              <Link to="/aviso-legal">Aviso legal</Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* LÍNEA DIVISORIA + COPYRIGHT Y DESARROLLADORA */}
      <div className="footer-inferior">
        <p className="footer-copyright">
          &copy; 2027 Xtart · Jornadas SABITECH
        </p>

        <img
          src={LOGO_DESARROLLADORA}
          alt="Logo de la empresa desarrolladora"
          className="footer-logo-desarrolladora"
        />
      </div>
    </footer>
  );
}

export default Footer;
