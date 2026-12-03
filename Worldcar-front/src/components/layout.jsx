import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./sidebar.jsx";
import Topbar from "./topbar.jsx";

function Layout({ children }) {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  function toggleSidebar() {
    if (window.matchMedia("(max-width: 760px)").matches) {
      setIsSidebarOpen((isOpen) => !isOpen);
      return;
    }

    setIsSidebarCollapsed((isCollapsed) => !isCollapsed);
  }

  function handleLogout() {
    try {
      localStorage.removeItem("token");
    } catch (error) {
      console.error("Error al cerrar la sesión:", error);
      setLogoutError("No se pudo cerrar la sesión. Inténtalo de nuevo.");
      return;
    }

    navigate("/login", { replace: true });
  }

  return (
    <div className={`dashboard-shell${isSidebarCollapsed ? " is-sidebar-collapsed" : ""}`}>
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onNavigate={closeSidebar}
        onLogout={handleLogout}
        logoutError={logoutError}
      />
      {isSidebarOpen && (
        <button
          className="dashboard-backdrop"
          type="button"
          aria-label="Cerrar menú de navegación"
          onClick={closeSidebar}
        />
      )}
      <div className="dashboard-main">
        <Topbar onMenuClick={toggleSidebar} />
        <div className="dashboard-content">{children}</div>
      </div>
    </div>
  );
}

export default Layout;