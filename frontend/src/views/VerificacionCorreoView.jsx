import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/ContextoAuth.jsx";
import { useTitulo } from "../hooks/useTitulo.js";
import "../styles/login-tarjeta.css";
import "../styles/login-formulario.css";
import "../styles/verificacion-correo.css";

/**
 * Pantalla entre el registro y el login: la cuenta se ha creado y se ha
 * enviado un enlace de confirmación al correo.
 * El correo llega desde RegisterView por location.state ({ correo }).
 */
export function VerificacionCorreoView() {
  useTitulo("Verifica tu correo");
  const { usuario } = useAuth();
  const { state } = useLocation();

  const correo = state?.correo ?? usuario?.correo;

  // Si se entra directamente a la ruta (sin haberse registrado), no hay nada que mostrar
  if (!correo) {
    return <Navigate to="/registro" replace />;
  }

  // Si el correo ya está confirmado, esta pantalla no tiene sentido
  if (usuario?.correo_confirmado) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="login">
      <section className="login-contenedor">
        <header className="login-header">
          <h1>SABITECH</h1>
        </header>

        <div className="verificacion">
          <div className="verificacion-icono" aria-hidden="true">
            <i className="bi bi-envelope-check"></i>
          </div>

          <h2>Revisa tu correo</h2>
          <p>
            Tu cuenta se ha creado correctamente. Te hemos enviado un enlace
            para verificarla a:
          </p>
          <p className="verificacion-correo">{correo}</p>
          <p>
            Pulsa el enlace del correo para activar tu cuenta. Caduca en 24
            horas. Si no lo ves, revisa la carpeta de spam.
          </p>
        </div>

        <footer className="login-footer">
          <p>
            ¿Ya lo has confirmado? <Link to="/login">Inicia sesión</Link>
          </p>
        </footer>
      </section>
    </main>
  );
}
