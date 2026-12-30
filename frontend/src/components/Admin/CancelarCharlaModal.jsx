import { useEffect, useRef } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ConfirmarBorradoModal.css"; // mismo estilo que el de borrar usuario

/**
 * Pop-up de confirmación para cancelar una charla.
 * `charla` es la charla a cancelar; null = cerrado.
 */
export function CancelarCharlaModal({
  charla,
  cancelando,
  onConfirmar,
  onCerrar,
}) {
  const dialogoRef = useRef(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    if (charla && !dialogo.open) dialogo.showModal();
    if (!charla && dialogo.open) dialogo.close();
  }, [charla]);

  return (
    <dialog
      ref={dialogoRef}
      className="modal-borrado"
      aria-labelledby="modal-cancelar-charla-titulo"
      onClose={onCerrar}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current && !cancelando) onCerrar();
      }}
    >
      <div className="modal-borrado-contenido">
        <div className="modal-borrado-icono" aria-hidden="true">
          <i className="bi bi-x-circle"></i>
        </div>

        <h2 id="modal-cancelar-charla-titulo">¿Cancelar charla?</h2>
        <p>
          Vas a cancelar <strong>{charla?.titulo}</strong>. Se cancelarán sus{" "}
          {charla?.plazas_ocupadas} reservas confirmadas y se avisará por correo
          a esas personas. Esta acción no se puede deshacer.
        </p>

        <div className="modal-borrado-acciones">
          <button
            type="button"
            className="modal-borrado-cancelar"
            onClick={onCerrar}
            disabled={cancelando}
          >
            Volver
          </button>
          <button
            type="button"
            className="modal-borrado-confirmar"
            onClick={onConfirmar}
            disabled={cancelando}
          >
            {cancelando ? "Cancelando..." : "Cancelar charla"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
