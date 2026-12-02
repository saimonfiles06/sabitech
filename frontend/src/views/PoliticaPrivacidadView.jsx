import LegalPagina from "../components/LegalPagina.jsx";
import { DATOS_LEGALES as d } from "../utils/datosLegales.js";
import { useTitulo } from "../hooks/useTitulo.js";
export function PoliticaPrivacidadView() {
  useTitulo("Política de privacidad");
  return (
    <LegalPagina titulo="Política de privacidad">
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <ul>
          <li>Responsable: {d.titular}</li>
          <li>NIF/CIF: {d.nif}</li>
          <li>Domicilio: {d.domicilio}</li>
          <li>Contacto: {d.email}</li>
        </ul>
      </section>

      <section>
        <h2>2. Datos que tratamos</h2>
        <p>
          Al registrarte y usar la plataforma tratamos los datos que nos
          facilitas (por ejemplo, nombre, correo electrónico y credenciales de
          acceso) y los datos derivados de tu actividad: charlas reservadas y
          asistencia.
        </p>
      </section>

      <section>
        <h2>3. Finalidad y base jurídica</h2>
        <ul>
          <li>
            Gestionar tu cuenta y tus reservas de charlas. Base jurídica:
            ejecución del servicio solicitado (art. 6.1.b RGPD).
          </li>
          <li>
            Controlar el aforo y la asistencia a las jornadas. Base jurídica:
            interés legítimo de la organización (art. 6.1.f RGPD).
          </li>
          <li>
            Atender tus consultas de contacto. Base jurídica: tu consentimiento
            (art. 6.1.a RGPD).
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Conservación</h2>
        <p>
          Conservaremos tus datos mientras mantengas tu cuenta y, después,
          durante los plazos necesarios para atender posibles responsabilidades
          legales.
        </p>
      </section>

      <section>
        <h2>5. Destinatarios</h2>
        <p>
          No cedemos tus datos a terceros salvo obligación legal. Pueden acceder
          a ellos proveedores que nos prestan servicios técnicos (alojamiento y
          mantenimiento) en calidad de encargados del tratamiento.
        </p>
      </section>

      <section>
        <h2>6. Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión,
          oposición, limitación del tratamiento y portabilidad escribiendo a{" "}
          <a href={`mailto:${d.email}`}>{d.email}</a>, indicando el derecho que
          quieres ejercer. Si consideras que tus derechos no han sido atendidos,
          puedes presentar una reclamación ante la Agencia Española de
          Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noreferrer">
            www.aepd.es
          </a>
          ).
        </p>
      </section>

      <section>
        <h2>7. Seguridad</h2>
        <p>
          Aplicamos medidas técnicas y organizativas razonables para proteger
          tus datos, entre ellas el acceso mediante credenciales y el uso de
          tokens de sesión.
        </p>
      </section>

      <section>
        <h2>8. Cookies y almacenamiento local</h2>
        <p>
          Esta web guarda en tu navegador la información necesaria para mantener
          tu sesión iniciada. No utiliza cookies publicitarias ni de seguimiento
          ni carga contenidos de terceros incrustados. Al pulsar la dirección
          del pie de página se abre Google Maps en una pestaña nueva, y a partir
          de ahí se aplica la política de privacidad de Google.
        </p>
      </section>
    </LegalPagina>
  );
}
