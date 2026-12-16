import "./PerfilCard.css";
import "./PerfilDatos.css";
import { useState } from "react";
import { ApiError } from "../../api/ApiError.js";
import { reenviarVerificacion } from "../../api/AuthApi.js";
import { useAuth } from "../../auth/ContextoAuth.jsx";

function PerfilDatos({ usuario }) {
  const { token } = useAuth();
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function reenviarCorreo() {
    setAviso("");
    setEnviando(true);

    try {
      const respuesta = await reenviarVerificacion(token);
      setAviso(respuesta.message);
    } catch (fallo) {
      if (fallo instanceof ApiError && fallo.status === 429) {
        setAviso("Demasiados intentos. Espera un minuto y vuelve a probar.");
      } else if (fallo instanceof ApiError) {
        setAviso(fallo.message);
      } else {
        setAviso("No se puede conectar con el servidor.");
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <article className="perfil-card perfil-card-datos">
      <div className="perfil-card-cabecera">
        <h2>Información personal</h2>
        <p>Datos asociados a tu cuenta.</p>
      </div>

      {/* INFORMACIÓN PERSONAL */}
      <div className="perfil-datos">
        <div className="perfil-dato">
          <span className="perfil-etiqueta">Nombre</span>
          <span className="perfil-valor">
            {usuario.nombre || "No disponible"}
          </span>
        </div>

        <div className="perfil-dato">
          <span className="perfil-etiqueta">Apellidos</span>
          <span className="perfil-valor">
            {usuario.apellidos || "No disponible"}
          </span>
        </div>

        <div className="perfil-dato">
          <span className="perfil-etiqueta">Correo electrónico</span>
          <span className="perfil-valor">
            {usuario.correo || "No disponible"}
          </span>
        </div>

        <div className="veri">
          <span
            className={`verificadoBox charla-rama ${usuario.correo_confirmado ? "verificado" : "noverificado"}`}
          >
            {usuario.correo_confirmado ? "Verificado" : "Por verificar"}
          </span>

          {!usuario.correo_confirmado && (
            <button type="button" onClick={reenviarCorreo} disabled={enviando}>
              {enviando ? "Enviando..." : "Reenviar correo de confirmación"}
            </button>
          )}

          {aviso && <p role="status">{aviso}</p>}
        </div>
      </div>

      {/* OPCIONES DE EDICIÓN */}
      <div className="perfil-edicion">
        <button type="button" className="perfil-boton-edicion" disabled>
          <i className="bi bi-pencil"></i>
          Editar datos
        </button>

        <button type="button" className="perfil-boton-edicion" disabled>
          <i className="bi bi-lock"></i>
          Cambiar contraseña
        </button>
      </div>
    </article>
  );
}

export default PerfilDatos;
