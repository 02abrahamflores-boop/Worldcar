function createInitialForm(account) {
  return {
    email: account?.email ?? "",
    username: account?.username ?? "",
    password: "",
    nombre: account?.person?.nombre ?? "",
    apellido: account?.person?.apellido ?? "",
    roleId: account?.roleId ? String(account.roleId) : "",
  };
}

function AccountsForm({ account, roles, isSaving, error, onSubmit, onCancel }) {
  const formId = account ? `account-form-${account.id}` : "account-form-new";
  const initialForm = createInitialForm(account);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values = {
      email: String(formData.get("email")).trim(),
      username: String(formData.get("username")).trim(),
      person: {
        nombre: String(formData.get("nombre")).trim(),
        apellido: String(formData.get("apellido")).trim(),
      },
      roleId: Number(formData.get("roleId")),
    };
    const password = String(formData.get("password")).trim();

    if (password) {
      values.password = password;
    }

    onSubmit(values);
  }

  return (
    <section className="accounts-card accounts-form-card">
      <div className="accounts-card-heading">
        <div>
          <p className="accounts-eyebrow">
            {account ? "ACTUALIZACIÓN" : "NUEVA CUENTA"}
          </p>
          <h2>{account ? "Editar cuenta" : "Registrar cuenta"}</h2>
        </div>
      </div>

      {error && (
        <p className="accounts-message is-error" role="alert">
          {error}
        </p>
      )}

      <form className="accounts-form" id={formId} onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            name="nombre"
            type="text"
            maxLength={100}
            defaultValue={initialForm.nombre}
            required
          />
        </label>
        <label>
          Apellido
          <input
            name="apellido"
            type="text"
            maxLength={100}
            defaultValue={initialForm.apellido}
            required
          />
        </label>
        <label>
          Nombre de usuario
          <input
            name="username"
            type="text"
            maxLength={15}
            defaultValue={initialForm.username}
            required
          />
        </label>
        <label>
          Correo electrónico
          <input
            name="email"
            type="email"
            maxLength={180}
            defaultValue={initialForm.email}
            required
          />
        </label>
        <label>
          Contraseña {account && <span>(opcional al editar)</span>}
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            required={!account}
          />
        </label>
        <label>
          Rol
          <select
            name="roleId"
            defaultValue={initialForm.roleId}
            required
            disabled={roles.length === 0}
          >
            <option value="" disabled>
              Selecciona un rol
            </option>
            {roles.map((role) => (
              <option value={role.id} key={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>

        <div className="accounts-form-actions">
          <button
            className="accounts-button is-secondary"
            type="button"
            onClick={onCancel}
            disabled={isSaving}
          >
            Cancelar
          </button>
          <button
            className="accounts-button"
            type="submit"
            disabled={isSaving || roles.length === 0}
          >
            {isSaving
              ? "Guardando..."
              : account
                ? "Guardar cambios"
                : "Crear cuenta"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AccountsForm;