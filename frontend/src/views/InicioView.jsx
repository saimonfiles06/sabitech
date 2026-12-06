import InicioHeader from "../components/InicioHeader.jsx";
import ListaCharlas_Body from "../components/Catalogo/ListaCharlas_body.jsx";
import Footer from "../components/Footer.jsx";
import { useTitulo } from "../hooks/useTitulo.js";
import "./InicioView.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export function InicioView() {
  useTitulo("Charlas");

  return (
    <div className="inicio-pagina">
      <InicioHeader />
      <ListaCharlas_Body />
      <Footer />
    </div>
  );
}
