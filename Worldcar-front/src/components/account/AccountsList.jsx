function getFullName(person) {
  if (!person || typeof person !== "object") {
    return "";
  }

  return [person.nombre, person.apellido]
    .filter((part) => typeof part === "string" && part.trim())
    .join(" ");
}

function AccountsList({
  accounts,
  roles,
  isLoading,
  deletingId,
  updatingStatusId,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const roleNames = new Map(roles.map((role) => [role.id, role.name]));

  return (
    <section className="accounts-card" aria-labelledby="accounts-list-title">
      <div className="accounts-card-heading">
        <div>
          <p className="accounts-eyebrow">DIRECTORIO</p>
          <h2 id="accounts-list-title">Cuentas registradas</h2>
        </div>
        <span className="accounts-count">{accounts.length}</span>
      </div>

      {isLoading ? (
        <p className="accounts-empty-state" role="status">
          Cargando cuentas...
        </p>
      ) : accounts.length === 0 ? (
        <p className="accounts-empty-state">
          Aún no hay cuentas registradas.
        </p>
      ) : (
        <div className="accounts-table-scroll">
          <table className="accounts-table">
            <thead>
              <tr>
                <th scope="col">Usuario</th>
                <th scope="col">Correo</th>
                <th scope="col">Rol</th>
                <th scope="col">Estado</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => {
                const fullName = getFullName(account.person);

                return (
                  <tr key={account.id}>
                    <td>
                      <strong>{fullName || account.username}</strong>
                      {fullName && (
                        <small className="accounts-username">
                          @{account.username}
                        </small>
                      )}
                    </td>
                    <td>{account.email}</td>
                    <td>{roleNames.get(account.roleId) || "Sin rol"}</td>
                    <td>
                      <span
                        className={`account-status${account.isActived ? " is-active" : " is-inactive"}`}
                      >
                        {account.isActived ? "Activa" : "Inactiva"}
                      </span>
                    </td>
                    <td>
                      <div className="accounts-actions">
                        <button
                          className="accounts-action-button"
                          type="button"
                          onClick={() => onEdit(account)}
                        >
                          Editar
                        </button>
                        <button
                          className={`accounts-action-button${account.isActived ? " is-danger" : ""}`}
                          type="button"
                          disabled={
                            deletingId === account.id ||
                            updatingStatusId === account.id
                          }
                          onClick={() => onToggleStatus(account)}
                        >
                          {updatingStatusId === account.id
                            ? "Actualizando..."
                            : account.isActived
                              ? "Desactivar"
                              : "Activar"}
                        </button>
                        <button
                          className="accounts-action-button is-danger"
                          type="button"
                          disabled={
                            deletingId === account.id ||
                            updatingStatusId === account.id
                          }
                          onClick={() => onDelete(account)}
                        >
                          {deletingId === account.id ? "Eliminando..." : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default AccountsList;