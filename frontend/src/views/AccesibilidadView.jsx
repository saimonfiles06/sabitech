import LegalPagina from "../components/LegalPagina.jsx";
import { DATOS_LEGALES as d } from "../utils/datosLegales.js";
import { useTitulo } from "../hooks/useTitulo.js";

export function AccesibilidadView() {
  useTitulo("Accesibilidad");
  return (
    <LegalPagina titulo="Accesibilidad">
      <section>
        <h2>1. Compromiso</h2>
        <p>
          {d.titular} se compromete a que la web de las {d.web} sea utilizable
          por el mayor número posible de personas, con independencia de sus
          capacidades o de los dispositivos que empleen.
        </p>
      </section>

      <section>
        <h2>2. Medidas adoptadas</h2>
        <ul>
          <li>Diseño adaptable a ordenador, tablet y móvil.</li>
          <li>
            Estructura semántica con encabezados y regiones de navegación.
          </li>
          <li>Textos alternativos en las imágenes informativas.</li>
          <li>Enlaces y botones con foco visible al navegar con teclado.</li>
          <li>Respeto a la preferencia del sistema de reducir animaciones.</li>
        </ul>
      </section>

      <section>
        <h2>3. Estado de conformidad</h2>
        <p>
          Este sitio se ha desarrollado tomando como referencia las Pautas de
          Accesibilidad para el Contenido Web (WCAG) 2.1 nivel AA. No se ha
          realizado todavía una auditoría externa, por lo que pueden existir
          contenidos que no cumplan plenamente estas pautas.
        </p>
      </section>

      <section>
        <h2>4. Contenidos de terceros</h2>
        <p>
          Elementos como el mapa incrustado son proporcionados por terceros y su
          accesibilidad depende de ellos.
        </p>
      </section>

      <section>
        <h2>5. Sugerencias y quejas</h2>
        <p>
          Si encuentras una barrera de accesibilidad o necesitas la información
          en otro formato, escríbenos a{" "}
          <a href={`mailto:${d.email}`}>{d.email}</a> o llama al {d.telefono}.
          Indica la dirección de la página, el problema encontrado y, si lo
          conoces, el dispositivo o tecnología de apoyo que usas.
        </p>
      </section>
    </LegalPagina>
  );
}
