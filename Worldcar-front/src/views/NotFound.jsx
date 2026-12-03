import { Link } from "react-router-dom";
import Layout from "../components/layout.jsx";

function NotFound() {
  return (
    <Layout>
      <main className="not-found-page">
        <section className="not-found-card" aria-labelledby="not-found-title">
          <p className="not-found-code">404</p>
          <h2 id="not-found-title">No encontramos esta página</h2>
          <p>
            Puede que la dirección haya cambiado o que no exista. Vuelve al panel
            para continuar.
          </p>
          <Link className="not-found-link" to="/dashboard">
            Volver al panel
          </Link>
        </section>
      </main>
    </Layout>
  );
}

export default NotFound;
