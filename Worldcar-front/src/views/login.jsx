import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth.service.js";

function Login() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    let session;
    try {
      session = await login(email, password);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ??
          "No fue posible iniciar sesión. Verifica tu conexión e inténtalo de nuevo.",
      );
      setIsSubmitting(false);
      return;
    }

    if (!session?.token) {
      setErrorMessage("El servidor no devolvió un token de sesión válido.");
      setIsSubmitting(false);
      return;
    }

    try {
      localStorage.setItem("token", session.token);
    } catch {
      setErrorMessage("No se pudo guardar la sesión en este navegador.");
      setIsSubmitting(false);
      return;
    }

    navigate("/dashboard", { replace: true });
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <p className="login-eyebrow">WORLDCAR</p>
        <h1 id="login-title">Bienvenido</h1>
        <p className="login-description">Inicia sesión para continuar</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nombre@ejemplo.com"
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            required
          />

          {errorMessage && (
            <p className="login-message login-error" role="alert">
              {errorMessage}
            </p>
          )}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default Login;
