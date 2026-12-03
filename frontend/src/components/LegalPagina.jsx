import { useEffect } from "react";
import InicioHeader from "./InicioHeader.jsx";
import Footer from "./Footer.jsx";
import { DATOS_LEGALES } from "../utils/datosLegales.js";

import "../views/InicioView.css"; // variables de color y estilos del header
import "../views/LegalView.css";

function LegalPagina({ titulo, children }) {
  // Al llegar desde el footer, la página empieza arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="inicio-pagina legal-pagina">
      <InicioHeader />
      <main className="legal">
        <h1>{titulo}</h1>
        <p className="legal-actualizacion">
          Última actualización: {DATOS_LEGALES.fechaActualizacion}
        </p>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default LegalPagina;
