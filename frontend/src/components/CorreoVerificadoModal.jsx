import { useEffect, useRef } from "react";
import "../styles/verificacion-correo.css";
import "./CorreoVerificadoModal.css";

/**
 * Pop-up que se muestra en el login cuando el usuario llega desde el enlace
 * de verificación del correo (/login?correo=verificado).
 * Usa <dialog>: se cierra con Esc y devuelve el foco al cerrarse.
 */
export function CorreoVerificadoModal({ abierto, onCerrar }) {
  const dialogoRef = useRef(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogoRef}
      className="modal-verificado"
      aria-labelledby="modal-verificado-titulo"
      onClose={onCerrar}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current) onCerrar();
      }}
    >
      <div className="modal-verificado-contenido verificacion">
        <div
          className="verificacion-icono verificacion-icono-ok"
          aria-hidden="true"
        >
          <i className="bi bi-patch-check"></i>
        </div>

        <h2 id="modal-verificado-titulo">¡Correo verificado!</h2>
        <p>
          Tu cuenta ya está activa. Inicia sesión para reservar las charlas que
          te interesen.
        </p>

        <button type="button" className="login-boton" onClick={onCerrar}>
          Aceptar
        </button>
      </div>
    </dialog>
  );
}
