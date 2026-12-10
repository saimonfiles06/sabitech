import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/ContextoAuth.jsx";
import logoTexto from "../assets/img/logo_texto.ico";
import "./InicioHeader.css";

function InicioHeader() {
  const { usuario } = useAuth();
  const { pathname } = useLocation();
  const esAdministrador = usuario?.rol === "administrador";
  const enPanel = pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <header className="inicio-header">
      <a href="/" className="inicio-logo">
        <img src={logoTexto} alt="Logo Sabitech" />
      </a>

      <nav className="inicio-accesos">
        {usuario ? (
          <>
            <span>Hola, {usuario.nombre}</span>

            <Link to="/perfil" className="inicio-boton-perfil">
              <i className="bi bi-person-circle"></i>
              Mi perfil
            </Link>

            {esAdministrador && (
              <Link
                to={enPanel ? "/" : "/admin"}
                className={`inicio-boton-login inicio-boton-admin${enPanel ? " inicio-boton-volver" : ""}`}
              >
                <i
                  className={`bi ${enPanel ? "bi-arrow-left" : "bi-gear"}`}
                ></i>
                {enPanel ? "Inicio" : "Panel admin"}
              </Link>
            )}
          </>
        ) : (
          <>
            <Link to="/login" className="inicio-boton-login">
              Iniciar sesión
            </Link>

            <Link to="/registro" className="inicio-boton-registro">
              Crear cuenta
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default InicioHeader;
