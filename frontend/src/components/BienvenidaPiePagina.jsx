import { Link } from "react-router-dom";
import "./BienvenidaPiePagina.css";

export default function BienvenidaPiePagina() {
  return (
    <footer className="sab-footer" id="contacto">
      <div className="sab-footer__main">
        <Link
          to="/"
          className="sab-footer__brand"
          aria-label="SABITECH, inicio"
        >
          <span className="sab-footer__mark" aria-hidden="true">
            X
          </span>
          <span>
            <strong>SABITECH</strong>
            <small>Las jornadas tecnológicas 2027</small>
          </span>
        </Link>

        <div className="sab-footer__column">
          <h3>Contacto</h3>
          <a href="mailto:correo@xtart.es">correo@xtart.es</a>
          <span>[Teléfono]</span>
          <span>[Dirección del centro]</span>
        </div>

        <div className="sab-footer__column">
          <h3>Información</h3>
          <Link to="/accesibilidad">Accesibilidad</Link>
          <Link to="/privacidad">Política de privacidad</Link>
          <Link to="/aviso-legal">Aviso legal</Link>
        </div>

        <div className="sab-footer__column sab-footer__column--social">
          <h3>SABITECH</h3>
          <p>Jornadas tecnológicas organizadas por XTART.</p>
          <Link to="/catalogo" className="sab-footer__catalog-link">
            Consultar catálogo <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="sab-footer__bottom">
        <span>© 2027 XTART · Jornadas SABITECH</span>
        <span>
          Desarrollado por <strong>SynapseIQ</strong>
        </span>
      </div>
    </footer>
  );
}
