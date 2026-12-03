function Topbar({ onMenuClick }) {
  return (
    <header className="dashboard-topbar">
      <div className="topbar-heading">
        <button
          className="topbar-menu-button"
          type="button"
          aria-label="Alternar menú de navegación"
          onClick={onMenuClick}
        >
          <span />
          <span />
          <span />
        </button>
        <div>
          <p className="topbar-breadcrumb">WORLDCAR / INICIO</p>
          <h1>Tu panel</h1>
        </div>
      </div>

      <div className="topbar-account">
        <span className="topbar-status">
          <span className="topbar-status-dot" />
          Espacio de trabajo
        </span>
        <span className="topbar-avatar" aria-hidden="true">
          W
        </span>
      </div>
    </header>
  );
}

export default Topbar;