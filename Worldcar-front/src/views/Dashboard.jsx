import Layout from "../components/layout.jsx";

const overviewCards = [
  {
    label: "Vehículos en inventario",
    value: "—",
    note: "Conecta tus datos para ver el total",
    icon: "◈",
    tone: "sand",
  },
  {
    label: "Clientes",
    value: "—",
    note: "Tu comunidad, siempre a la mano",
    icon: "◎",
    tone: "clay",
  },
  {
    label: "Ventas del mes",
    value: "—",
    note: "Aquí aparecerá tu actividad mensual",
    icon: "↗",
    tone: "olive",
  },
];

function Dashboard() {
  return (
    <Layout>
      <main className="dashboard-page" id="inicio">
        <section className="dashboard-hero" aria-labelledby="dashboard-title">
          <div className="dashboard-hero-copy">
            <span className="dashboard-kicker">
              <span className="hero-kicker-star">✦</span> UN BUEN DÍA PARA AVANZAR
            </span>
            <h2 id="dashboard-title">
              Todo tu mundo,
              <br />
              <span>en movimiento.</span>
            </h2>
            <p>
              Bienvenido a tu espacio Worldcar. Aquí comienza una forma más
              simple de llevar tu operación.
            </p>
            <a className="dashboard-primary-link" href="#inventario">
              Explorar mi espacio <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="dashboard-hero-art" aria-hidden="true">
            <span className="hero-orbit hero-orbit-one" />
            <span className="hero-orbit hero-orbit-two" />
            <span className="hero-sun" />
            <span className="hero-road" />
            <span className="hero-car">
              <svg viewBox="0 0 250 120" role="presentation">
                <path
                  d="M37 73 52 42c4-8 12-13 21-14l77-5c12-1 23 5 29 15l18 29 18 7c7 3 11 9 11 17v9H18v-9c0-7 4-13 10-16l9-2Z"
                  fill="currentColor"
                />
                <path
                  d="m68 43 9-2 69-5c7-.5 13 2 17 8l13 20H54l14-21Z"
                  fill="#ead9bd"
                />
                <path d="m155 37 2 27h-61V41l59-4Z" fill="#c8a47a" />
                <path
                  d="M22 78h17m161 0h24"
                  fill="none"
                  stroke="#f8f2e8"
                  strokeLinecap="round"
                  strokeWidth="5"
                />
                <circle cx="66" cy="91" r="16" fill="#3f332b" />
                <circle cx="66" cy="91" r="7" fill="#e9dcc8" />
                <circle cx="190" cy="91" r="16" fill="#3f332b" />
                <circle cx="190" cy="91" r="7" fill="#e9dcc8" />
                <path d="M215 72h10v9h-10z" fill="#f3d9a3" />
              </svg>
            </span>
            <span className="hero-art-caption">VAMOS ADELANTE</span>
          </div>
          <span className="hero-decoration hero-decoration-one" aria-hidden="true">
            ✳
          </span>
          <span className="hero-decoration hero-decoration-two" aria-hidden="true">
            ✦
          </span>
        </section>

        <section className="overview-section" aria-labelledby="overview-title">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">TU NEGOCIO, DE UN VISTAZO</p>
              <h2 id="overview-title">Resumen general</h2>
            </div>
            <span className="overview-updating">Vista inicial</span>
          </div>

          <div className="overview-grid">
            {overviewCards.map((card) => (
              <article className="overview-card" key={card.label}>
                <div className={`overview-icon overview-icon-${card.tone}`}>
                  <span aria-hidden="true">{card.icon}</span>
                </div>
                <p className="overview-label">{card.label}</p>
                <p className="overview-value">{card.value}</p>
                <p className="overview-note">{card.note}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="dashboard-lower-grid">
          <section
            className="dashboard-panel inventory-panel"
            id="inventario"
            aria-labelledby="inventory-title"
          >
            <div className="panel-heading">
              <div>
                <p className="section-eyebrow">TU CATÁLOGO</p>
                <h2 id="inventory-title">Inventario</h2>
              </div>
              <span className="panel-heading-icon" aria-hidden="true">
                ◈
              </span>
            </div>
            <div className="panel-empty-state">
              <span className="empty-state-art" aria-hidden="true">
                <span className="empty-state-sun" />
                <span className="empty-state-car">🚙</span>
              </span>
              <h3>Tu próximo gran viaje empieza aquí</h3>
              <p>
                Cuando conectemos tu inventario, tus vehículos aparecerán en
                este espacio.
              </p>
            </div>
          </section>

          <section
            className="dashboard-panel activity-panel"
            id="actividad"
            aria-labelledby="activity-title"
          >
            <div className="panel-heading">
              <div>
                <p className="section-eyebrow">LO QUE VA PASANDO</p>
                <h2 id="activity-title">Actividad reciente</h2>
              </div>
              <span className="panel-heading-icon" aria-hidden="true">
                ◷
              </span>
            </div>
            <div className="activity-empty">
              <span className="activity-empty-mark" aria-hidden="true">
                ✦
              </span>
              <div>
                <h3>Todo tranquilo por aquí</h3>
                <p>Las novedades de tu negocio aparecerán en este espacio.</p>
              </div>
            </div>
            <div className="activity-tip">
              <span aria-hidden="true">☼</span>
              <p>Un paso a la vez. Vas por buen camino.</p>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}

export default Dashboard;