import { useEffect, useRef } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ConfirmarBorradoModal.css";

/**
 * Pop-up de confirmación para borrar un usuario (mismo estilo que el de
 * correo verificado). Usa <dialog>: se cierra con Esc y devuelve el foco.
 * `usuario` es el usuario a borrar; null = cerrado.
 */
export function ConfirmarBorradoModal({
  usuario,
  borrando,
  onConfirmar,
  onCerrar,
}) {
  const dialogoRef = useRef(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    if (usuario && !dialogo.open) dialogo.showModal();
    if (!usuario && dialogo.open) dialogo.close();
  }, [usuario]);

  return (
    <dialog
      ref={dialogoRef}
      className="modal-borrado"
      aria-labelledby="modal-borrado-titulo"
      onClose={onCerrar}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current && !borrando) onCerrar();
      }}
    >
      <div className="modal-borrado-contenido">
        <div className="modal-borrado-icono" aria-hidden="true">
          <i className="bi bi-trash"></i>
        </div>

        <h2 id="modal-borrado-titulo">¿Borrar usuario?</h2>
        <p>
          Vas a borrar a <strong>{usuario?.nombreCompleto}</strong> (
          {usuario?.correo}). Esta acción no se puede deshacer.
        </p>

        <div className="modal-borrado-acciones">
          <button
            type="button"
            className="modal-borrado-cancelar"
            onClick={onCerrar}
            disabled={borrando}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="modal-borrado-confirmar"
            onClick={onConfirmar}
            disabled={borrando}
          >
            {borrando ? "Borrando..." : "Borrar"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
