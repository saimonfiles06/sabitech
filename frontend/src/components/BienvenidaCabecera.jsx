import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../auth/ContextoAuth.jsx";
import "./BienvenidadCabecera.css";

export default function BienvenidadCabecera() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const { usuario, cerrarSesion } = useAuth();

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
            {usuario ? (
              <div className="sab-nav__user">
                <span className="sab-nav__username">
                  Hola, {usuario.nombre}
                </span>

                <Link
                  to="/perfil"
                  className="sab-nav__profile"
                  onClick={closeMenu}
                >
                  Mi cuenta
                </Link>

                <button
                  type="button"
                  className="sab-nav__logout"
                  onClick={() => {
                    cerrarSesion();
                    closeMenu();
                  }}
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="sab-nav__login"
                  onClick={closeMenu}
                >
                  Iniciar sesión
                </Link>

                <Link
                  to="/registro"
                  className="sab-button sab-button--dark sab-nav__register"
                  onClick={closeMenu}
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
      <div className="sab-header__accent" />
    </header>
  );
}
