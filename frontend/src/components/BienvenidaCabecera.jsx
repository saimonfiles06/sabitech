import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./BienvenidadCabecera.css";

export default function BienvenidadCabecera() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sab-header">
      <div className="sab-header__inner">
        <Link
          to="/"
          className="sab-brand"
          aria-label="SABITECH, inicio"
          onClick={closeMenu}
        >
          <span className="sab-brand__mark" aria-hidden="true">
            X
          </span>
          <span className="sab-brand__copy">
            <strong>SABITECH</strong>
            <small>Las jornadas tecnológicas 2027</small>
          </span>
        </Link>

        <button
          className="sab-header__toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`sab-nav ${menuOpen ? "sab-nav--open" : ""}`}
          aria-label="Navegación principal"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Inicio
          </NavLink>
          <NavLink to="/catalogo" onClick={closeMenu}>
            Catálogo de charlas
          </NavLink>
          <NavLink to="/sobre-sabitech" onClick={closeMenu}>
            Sobre SABITECH
          </NavLink>
          <NavLink to="/contacto" onClick={closeMenu}>
            Contacto
          </NavLink>
          <div className="sab-nav__account">
            <Link to="/login" className="sab-nav__login" onClick={closeMenu}>
              Iniciar sesión
            </Link>
            <Link
              to="/registro"
              className="sab-button sab-button--dark sab-nav__register"
              onClick={closeMenu}
            >
              Crear cuenta
            </Link>
          </div>
        </nav>
      </div>
      <div className="sab-header__accent" />
    </header>
  );
}
