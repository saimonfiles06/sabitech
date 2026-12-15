import { useTitulo } from "../../hooks/useTitulo.js";

function AdminProximamente({ titulo }) {
  useTitulo(titulo);

  return (
    <section>
      <h1>{titulo}</h1>
      <p>Sección en construcción.</p>
    </section>
  );
}

export default AdminProximamente;
