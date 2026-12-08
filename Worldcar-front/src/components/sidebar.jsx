import { useEffect, useState } from "react";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import PointOfSaleOutlinedIcon from "@mui/icons-material/PointOfSaleOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import WidgetsOutlinedIcon from "@mui/icons-material/WidgetsOutlined";
import { getMenu } from "../services/menu.service.js";

const menuIcons = {
  dashboard: DashboardOutlinedIcon,
  dashboardoutlined: DashboardOutlinedIcon,
  settings: SettingsOutlinedIcon,
  settingsoutlined: SettingsOutlinedIcon,
  configuracion: SettingsOutlinedIcon,
  inventory: Inventory2OutlinedIcon,
  inventory2: Inventory2OutlinedIcon,
  inventory2outlined: Inventory2OutlinedIcon,
  inventario: Inventory2OutlinedIcon,
  invetario: Inventory2OutlinedIcon,
  pointofsale: PointOfSaleOutlinedIcon,
  pointofsaleoutlined: PointOfSaleOutlinedIcon,
  ventas: PointOfSaleOutlinedIcon,
};

function getMenuIcon(item) {
  const iconName =
    typeof item.icon === "string"
      ? item.icon.replace(/Icon$/i, "").replace(/[^a-z0-9]/gi, "").toLowerCase()
      : "";
  const menuName =
    typeof item.name === "string"
      ? item.name.replace(/[^a-z0-9]/gi, "").toLowerCase()
      : "";

  return menuIcons[iconName] || menuIcons[menuName] || WidgetsOutlinedIcon;
}

function Sidebar({
  isOpen,
  isCollapsed,
  onNavigate,
  onToggleCollapse,
  onLogout,
  logoutError,
}) {
  const [navigationItems, setNavigationItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [menuError, setMenuError] = useState(false);
  const [collapsedSubmenus, setCollapsedSubmenus] = useState({});

  function toggleSubmenu(menuKey) {
    setCollapsedSubmenus((current) => ({
      ...current,
      [menuKey]: !current[menuKey],
    }));
  }

  useEffect(() => {
    let isMounted = true;

    getMenu()
      .then(({ menu }) => {
        if (!Array.isArray(menu)) {
          throw new Error("La respuesta del menú no tiene un formato válido.");
        }

        if (isMounted) {
          setNavigationItems(
            [...menu].sort((first, second) => first.order - second.order),
          );
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error al cargar el menú:", error);
        if (isMounted) {
          setMenuError(true);
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <aside
      id="dashboard-sidebar"
      className={`dashboard-sidebar${isOpen ? " is-open" : ""}${isCollapsed ? " is-collapsed" : ""}`}
    >
      <div className="sidebar-header">
        <a
          className="sidebar-brand"
          href="#inicio"
          onClick={onNavigate}
          title="Worldcar"
        >
          <span className="sidebar-brand-mark" aria-hidden="true">
            w
          </span>
          <span className="sidebar-brand-copy">
            <strong>worldcar</strong>
            <small>tu espacio de movilidad</small>
          </span>
        </a>
        <button
          className={`sidebar-collapse-toggle${isCollapsed ? " is-collapsed" : ""}`}
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? "Expandir menú" : "Contraer menú"}
          aria-expanded={!isCollapsed}
          aria-controls="dashboard-sidebar"
          title={isCollapsed ? "Expandir menú" : "Contraer menú"}
        >
          <ChevronLeftIcon aria-hidden="true" />
        </button>
      </div>

      <p className="sidebar-section-label">MENÚ PRINCIPAL</p>
      <nav
        className="sidebar-nav"
        aria-label="Navegación principal"
        aria-busy={isLoading}
      >
        {isLoading && <p>Cargando menú...</p>}
        {menuError && <p role="alert">No se pudo cargar el menú.</p>}
        {navigationItems.map((item, index) => {
          const menuKey = `${item.route || item.name || "menu-item"}-${index}`;
          const subModules = Array.isArray(item.subModules) ? item.subModules : [];
          const isExpanded = !collapsedSubmenus[menuKey];
          const submenuId = `sidebar-submenu-${index}`;
          const MenuIcon = getMenuIcon(item);

          return (
            <div className="sidebar-nav-group" key={menuKey}>
              <div className="sidebar-link-row">
                <a
                  className={`sidebar-link${index === 0 ? " is-active" : ""}`}
                  href={item.route}
                  onClick={onNavigate}
                  aria-current={index === 0 ? "page" : undefined}
                  title={item.name}
                >
                  <span className="sidebar-link-icon" aria-hidden="true">
                    <MenuIcon fontSize="small" />
                  </span>
                  <span className="sidebar-link-label">{item.name}</span>
                  {index === 0 && (
                    <span className="sidebar-link-dot" aria-hidden="true" />
                  )}
                </a>
                {subModules.length > 0 && (
                  <button
                    className={`sidebar-submenu-toggle${isExpanded ? " is-expanded" : ""}`}
                    type="button"
                    aria-label={`${isExpanded ? "Contraer" : "Expandir"} ${item.name}`}
                    aria-expanded={isExpanded}
                    aria-controls={submenuId}
                    onClick={() => toggleSubmenu(menuKey)}
                  >
                    <ExpandMoreIcon fontSize="small" aria-hidden="true" />
                  </button>
                )}
              </div>
              {subModules.length > 0 && (
                <div
                  className="sidebar-subnav"
                  id={submenuId}
                  hidden={!isExpanded}
                >
                  {subModules.map((subModule, subIndex) => (
                    <a
                      className="sidebar-sublink"
                      href={subModule.route}
                      key={`${subModule.route || subModule.name || "submodule"}-${subIndex}`}
                      onClick={onNavigate}
                    >
                      {subModule.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-note">
        <span className="sidebar-note-icon" aria-hidden="true">
          ✦
        </span>
        <strong>Todo en su lugar</strong>
        <p>Tu operación, organizada en un solo espacio.</p>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-footer-account">
          <span className="sidebar-avatar" aria-hidden="true">
            W
          </span>
          <span className="sidebar-footer-account-copy">
            <strong>Worldcar</strong>
            <small>Panel de gestión</small>
          </span>
        </div>
        <button
          className="sidebar-logout"
          type="button"
          onClick={onLogout}
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
        >
          <LogoutOutlinedIcon aria-hidden="true" />
          <span className="sidebar-logout-label">Cerrar sesión</span>
        </button>
        {logoutError && (
          <p className="sidebar-logout-error" role="alert">
            {logoutError}
          </p>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;