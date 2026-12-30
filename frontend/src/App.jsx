import { Navigate, Route, Routes } from "react-router-dom";
import { InicioView } from "./views/InicioView.jsx";
import { LoginView } from "./views/LoginView.jsx";
import { RegisterView } from "./views/RegisterView.jsx";
import PerfilView from "./views/PerfilView.jsx";
import { AccesibilidadView } from "./views/AccesibilidadView.jsx";
import { PoliticaPrivacidadView } from "./views/PoliticaPrivacidadView.jsx";
import { AvisoLegalView } from "./views/AvisoLegalView.jsx";
import { VerificacionCorreoView } from "./views/VerificacionCorreoView.jsx";
import AdminLayout from "./components/Admin/AdminLayout.jsx";
import AdminUsuariosView from "./views/admin/AdminUsuariosView.jsx";
import AdminCharlasView from "./views/admin/AdminCharlasView.jsx";
import AdminProximamente from "./views/admin/AdminProximamente.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<InicioView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/registro" element={<RegisterView />} />
      <Route path="/verificar-correo" element={<VerificacionCorreoView />} />
      <Route path="/perfil" element={<PerfilView />} />
      <Route path="/accesibilidad" element={<AccesibilidadView />} />
      <Route path="/politica-privacidad" element={<PoliticaPrivacidadView />} />
      <Route path="/aviso-legal" element={<AvisoLegalView />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="usuarios" replace />} />
        <Route path="usuarios" element={<AdminUsuariosView />} />
        <Route path="charlas" element={<AdminCharlasView />} />
        <Route
          path="asistencias"
          element={<AdminProximamente key="asistencias" titulo="Asistencias" />}
        />
        <Route
          path="estadisticas"
          element={
            <AdminProximamente key="estadisticas" titulo="Estadísticas" />
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
