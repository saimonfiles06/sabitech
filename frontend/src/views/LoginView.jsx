import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CorreoVerificadoModal } from "../components/CorreoVerificadoModal.jsx";
import { ApiError } from "../api/ApiError.js";
import { useAuth } from "../auth/ContextoAuth.jsx";
import "../styles/login-tarjeta.css";
import "../styles/login-formulario.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useTitulo } from "../hooks/useTitulo.js";

export function LoginView() {
  useTitulo("Iniciar sesión");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const correoVerificado = searchParams.get("correo") === "verificado";

  function cerrarAviso() {
    // Quita ?correo=verificado de la URL para que no reaparezca al recargar
    if (correoVerificado) setSearchParams({}, { replace: true });
  }
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!correo.trim() || !password) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setError("Introduce un correo electrónico válido.");
      return;
    }

    setEnviando(true);

    try {
      await iniciarSesion(correo.trim(), password);
      navegar("/");
    } catch (fallo) {
      if (fallo instanceof ApiError && fallo.status === 429) {
        setError("Demasiados intentos. Espera un minuto y vuelve a probar.");
      } else if (fallo instanceof ApiError) {
        setError(fallo.message);
      } else {
        setError("No se puede conectar con el servidor.");
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="login">
      <CorreoVerificadoModal
        abierto={correoVerificado}
        onCerrar={cerrarAviso}
      />
      <div className="login-layout">
        <aside className="login-pasos">
          <h1>Reserva tu plaza en las jornadas SABITECH</h1>

          <ol className="login-pasos-lista">
            <li>Consulta el programa.</li>
            <li>Reserva y cancela tus plazas cuando quieras.</li>
            <li>Accede con tu código QR el día de la charla.</li>
          </ol>
        </aside>

        <section className="login-contenedor">
          <header className="login-header">
            <h1>SABITECH</h1>
            <h2>Iniciar sesión</h2>
            <p>Introduce tus credenciales para acceder a tu cuenta.</p>
          </header>

          <form className="login-formulario" onSubmit={handleSubmit}>
            <div className="login-campo">
              <label htmlFor="correo">Correo electrónico</label>

              <input
                type="email"
                id="correo"
                name="correo"
                placeholder="ejemplo@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="login-campo">
              <label htmlFor="password">Contraseña</label>

              <div className="login-password">
                <input
                  type={mostrarPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Introduce tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >
                  <i
                    className={
                      mostrarPassword ? "bi bi-eye-slash" : "bi bi-eye"
                    }
                    aria-hidden="true"
                  ></i>
                </button>
              </div>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="login-boton" disabled={enviando}>
              {enviando ? "Entrando..." : "Iniciar sesión"}
            </button>
          </form>

          <footer className="login-footer">
            <p>
              ¿Todavía no tienes una cuenta?{" "}
              <Link to="/registro">Regístrate</Link>
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}
