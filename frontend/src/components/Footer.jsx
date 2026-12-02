import { Link } from "react-router-dom";
import "./Footer.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const FECHA_INICIO = "1 de diciembre de 2026"; // TODO: fecha inicio real
const FECHA_FIN = "2 de diciembre de 2026"; // TODO: fecha fin real

const URL_MAPA =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3158.5648557013683!2d-0.38283153066408326!3d39.464200487177145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd604fe8c8e5fcfb%3A0x4759b8a40b55f657!2sXTART%20Formaci%C3%B3n%20Profesional!5e1!3m2!1ses!2ses!4v1796203676807!5m2!1ses!2ses";

const CONTACTO = {
  email: "info@xtart.es", // TODO: Actualizar con el correo de contacto real
  telefono: "+34 900 000 000", // TODO: Actualizar con el teléfono de contacto real
  direccion: "Calle San Vicente Mártir, 148, 46007 Valencia",
};

// Logos en frontend/public/ (si aún no existen, se muestra el texto alternativo)
//TODO: Meter en las carpetas los logos + Cambio rutas si fuera necesario
const LOGO_XTART = "/logo_xtart.png"; // TODO: ruta correcta al logo de Xtart
const LOGO_DESARROLLADORA = "/favicon-synapseIQ.svg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        {/* COLUMNA 1: Xtart, fechas y ubicación */}
        <section className="footer-columna" aria-label="Xtart y ubicación">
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

          <iframe
            className="footer-mapa"
            title="Ubicación de las jornadas SABITECH"
            src={URL_MAPA}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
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
              <span>{CONTACTO.direccion}</span>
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
        <p className="footer-copyright">© 2027 Xtart · Jornadas SABITECH</p>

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
