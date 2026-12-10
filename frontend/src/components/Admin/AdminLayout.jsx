import { Navigate, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/ContextoAuth.jsx";
import InicioHeader from "../InicioHeader.jsx";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./AdminLayout.css";

const SECCIONES = [
  { ruta: "charlas", texto: "Charlas", icono: "bi-calendar-event" },
  { ruta: "usuarios", texto: "Usuarios", icono: "bi-people" },
  { ruta: "asistencias", texto: "Asistencias", icono: "bi-clipboard-check" },
  { ruta: "estadisticas", texto: "Estadísticas", icono: "bi-bar-chart" },
];

function AdminLayout() {
  const { usuario } = useAuth();

  // Solo los administradores pueden entrar al panel
  if (usuario?.rol !== "administrador") {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-pagina">
      <InicioHeader />

      <div className="admin-cuerpo">
        <aside className="admin-sidebar">
          <p className="admin-sidebar-titulo">Administración</p>

          <nav aria-label="Secciones de administración">
            {SECCIONES.map((seccion) => (
              <NavLink
                key={seccion.ruta}
                to={seccion.ruta}
                className="admin-enlace"
              >
                <i className={`bi ${seccion.icono}`}></i>
                {seccion.texto}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="admin-contenido">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
