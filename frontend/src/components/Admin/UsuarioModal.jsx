import { useEffect, useRef, useState } from "react";
import { ApiError } from "../../api/ApiError.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./UsuarioModal.css";

/**
 * Pop-up con los datos de un usuario. Con `soloLectura` solo los muestra
 * (detalles); sin ella permite editarlos y aparece el botón Guardar, que
 * está desactivado mientras no haya cambios.
 * Se monta solo cuando hay un usuario seleccionado.
 *
 * `onGuardar(datos)` recibe { nombre, apellidos, correo_electronico } y
 * devuelve una promesa; si falla, el error se muestra dentro del pop-up.
 */
export function UsuarioModal({
  usuario,
  soloLectura = false,
  onGuardar,
  onCerrar,
}) {
  const dialogoRef = useRef(null);

  const [datos, setDatos] = useState({
    nombre: usuario.nombre,
    apellidos: usuario.apellidos,
    correo_electronico: usuario.correo,
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (dialogo && !dialogo.open) dialogo.showModal();
  }, []);

  const limpios = {
    nombre: datos.nombre.trim(),
    apellidos: datos.apellidos.trim(),
    correo_electronico: datos.correo_electronico.trim(),
  };
  const hayCambios =
    limpios.nombre !== usuario.nombre ||
    limpios.apellidos !== usuario.apellidos ||
    limpios.correo_electronico !== usuario.correo;
  const correoCambia = limpios.correo_electronico !== usuario.correo;

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  async function guardar(evento) {
    evento.preventDefault();
    if (!hayCambios || guardando) return;

    setError("");
    setGuardando(true);

    try {
      await onGuardar(limpios);
      // El padre cierra el pop-up al terminar bien
    } catch (fallo) {
      if (fallo instanceof ApiError && fallo.status === 422) {
        setError(
          fallo.body?.errors?.correo_electronico
            ? "Ya existe una cuenta con ese correo."
            : fallo.message,
        );
      } else if (fallo instanceof ApiError) {
        setError(fallo.message);
      } else {
        setError("No se puede conectar con el servidor.");
      }
      setGuardando(false);
    }
  }

  return (
    <dialog
      ref={dialogoRef}
      className="modal-usuario"
      aria-labelledby="modal-usuario-titulo"
      onClose={onCerrar}
      onCancel={(e) => guardando && e.preventDefault()}
      onClick={(e) => {
        // Clic en el fondo oscuro (fuera del contenido) = cerrar
        if (e.target === dialogoRef.current && !guardando) onCerrar();
      }}
    >
      <form className="modal-usuario-contenido" onSubmit={guardar}>
        <h2 id="modal-usuario-titulo">
          {soloLectura ? "Detalles del usuario" : "Editar usuario"}
        </h2>

        <label>
          Nombre
          <input
            name="nombre"
            value={datos.nombre}
            onChange={cambiar}
            maxLength={50}
            readOnly={soloLectura}
            required
          />
        </label>

        <label>
          Apellidos
          <input
            name="apellidos"
            value={datos.apellidos}
            onChange={cambiar}
            maxLength={50}
            readOnly={soloLectura}
            required
          />
        </label>

        <label>
          Correo electrónico
          <input
            type="email"
            name="correo_electronico"
            value={datos.correo_electronico}
            onChange={cambiar}
            maxLength={50}
            readOnly={soloLectura}
            required
          />
        </label>

        {!soloLectura && correoCambia && (
          <p className="modal-usuario-aviso">
            <i className="bi bi-info-circle" aria-hidden="true"></i> Al cambiar
            el correo, el usuario tendrá que verificarlo de nuevo.
          </p>
        )}

        <dl className="modal-usuario-info">
          <div>
            <dt>Rol</dt>
            <dd>{usuario.rol}</dd>
          </div>
          <div>
            <dt>Verificado</dt>
            <dd>{usuario.correo_confirmado ? "Sí" : "No"}</dd>
          </div>
          <div>
            <dt>Reservas</dt>
            <dd>{usuario.numero_reservas}</dd>
          </div>
        </dl>

        {error && (
          <p className="modal-usuario-error" role="alert">
            {error}
          </p>
        )}

        <div className="modal-usuario-acciones">
          <button
            type="button"
            className="modal-usuario-cerrar"
            onClick={onCerrar}
            disabled={guardando}
          >
            {soloLectura ? "Cerrar" : "Cancelar"}
          </button>

          {!soloLectura && (
            <button
              type="submit"
              className="modal-usuario-guardar"
              disabled={!hayCambios || guardando}
            >
              {guardando ? "Guardando..." : "Guardar cambios"}
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
