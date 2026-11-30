import "./CatalogoCabecera.css";

// Ramas del catálogo (coinciden con el enum de la tabla charlas)
const RAMAS = ["Tech", "Salud", "Business"];

function CatalogoCabecera({ numeroDias, numeroCharlas }) {
  return (
    <div className="catalogo-cabecera">
      {/* TÍTULO Y NÚMERO DE DÍAS */}
      <div className="catalogo-titulos">
        <h1>Catálogo de charlas</h1>
        <h2>
          {numeroDias} {numeroDias === 1 ? "día" : "días"} de charlas
        </h2>
      </div>

      {/* FILTRO POR RAMA Y NÚMERO DE CHARLAS */}
      <div className="catalogo-filtro">
        <label htmlFor="filtro-rama" className="catalogo-filtro-label">
          Filtrar por rama
        </label>

        {/* De momento solo interfaz: todavía no filtra */}
        <select
          id="filtro-rama"
          className="catalogo-filtro-select"
          defaultValue="todas"
        >
          <option value="todas">Todas las ramas</option>
          {RAMAS.map((rama) => (
            <option key={rama} value={rama}>
              {rama}
            </option>
          ))}
        </select>

        <p className="catalogo-filtro-contador">
          {numeroCharlas} {numeroCharlas === 1 ? "charla" : "charlas"}
        </p>
      </div>
    </div>
  );
}

export default CatalogoCabecera;
