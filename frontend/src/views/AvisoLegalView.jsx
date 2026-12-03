import LegalPagina from "../components/LegalPagina.jsx";
import { DATOS_LEGALES as d } from "../utils/datosLegales.js";
import { useTitulo } from "../hooks/useTitulo.js";
export function AvisoLegalView() {
  useTitulo("Aviso legal");
  return (
    <LegalPagina titulo="Aviso legal">
      <section>
        <h2>1. Datos identificativos</h2>
        <p>
          En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la
          Información y de Comercio Electrónico (LSSI-CE), se informa de que
          este sitio web es titularidad de:
        </p>
        <ul>
          <li>Titular: {d.titular}</li>
          <li>NIF/CIF: {d.nif}</li>
          <li>Domicilio: {d.domicilio}</li>
          <li>Correo electrónico: {d.email}</li>
          <li>Teléfono: {d.telefono}</li>
        </ul>
      </section>

      <section>
        <h2>2. Objeto</h2>
        <p>
          Este sitio web permite consultar y reservar plaza en las charlas de
          las {d.web}. El acceso y uso del sitio atribuye la condición de
          usuario e implica la aceptación de este aviso legal.
        </p>
      </section>

      <section>
        <h2>3. Condiciones de uso</h2>
        <p>
          El usuario se compromete a hacer un uso adecuado de la web y de sus
          contenidos, y a no emplearlos para actividades ilícitas o contrarias a
          la buena fe. Asimismo, es responsable de la veracidad de los datos que
          facilite al registrarse y de custodiar sus credenciales de acceso.
        </p>
      </section>

      <section>
        <h2>4. Propiedad intelectual e industrial</h2>
        <p>
          Los textos, imágenes, logotipos, marcas y el código de este sitio web
          pertenecen a {d.titular} o a sus licenciantes. Queda prohibida su
          reproducción, distribución o transformación sin autorización expresa.
        </p>
      </section>

      <section>
        <h2>5. Responsabilidad</h2>
        <p>
          {d.titular} no se hace responsable de las interrupciones o fallos
          técnicos del servicio, ni de los daños derivados de un uso indebido
          del sitio. Se reserva el derecho a modificar los contenidos y
          condiciones del sitio en cualquier momento.
        </p>
      </section>

      <section>
        <h2>6. Enlaces externos</h2>
        <p>
          Este sitio puede incluir enlaces a páginas de terceros (por ejemplo,
          Google Maps para consultar la ubicación). {d.titular} no controla ni
          se responsabiliza de sus contenidos ni de sus políticas de privacidad.
        </p>
      </section>

      <section>
        <h2>7. Legislación aplicable y jurisdicción</h2>
        <p>
          Este aviso legal se rige por la legislación española. Para cualquier
          controversia, las partes se someterán a los juzgados y tribunales que
          resulten competentes conforme a la normativa vigente.
        </p>
      </section>
    </LegalPagina>
  );
}
