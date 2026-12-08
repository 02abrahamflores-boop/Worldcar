import { useEffect, useState } from "react";
import AccountsForm from "../components/account/AccountsForm.jsx";
import AccountsList from "../components/account/AccountsList.jsx";
import Layout from "../components/layout.jsx";
import {
  activateAccount,
  createAccount,
  deactivateAccount,
  deleteAccount,
  getAccounts,
  getRoles,
  updateAccount,
} from "../services/accounts.service.js";

function AccountsManager() {
  const [accounts, setAccounts] = useState([]);
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadInitialData() {
      try {
        const [accountList, roleList] = await Promise.all([
          getAccounts(),
          getRoles(),
        ]);

        if (!Array.isArray(accountList) || !Array.isArray(roleList)) {
          throw new Error("La respuesta del servidor no tiene un formato válido.");
        }

        if (isMounted) {
          setAccounts(accountList);
          setRoles(roleList);
        }
      } catch (error) {
        console.error("Error al cargar las cuentas:", error);
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message ??
              "No fue posible cargar las cuentas de usuario.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  function startCreate() {
    setEditingAccount(null);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function startEdit(account) {
    setEditingAccount(account);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingAccount(null);
    setErrorMessage("");
  }

  async function handleSave(accountData) {
    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    let result;
    try {
      result = editingAccount
        ? await updateAccount(editingAccount.id, accountData)
        : await createAccount(accountData);
    } catch (error) {
      console.error("Error al guardar la cuenta:", error);
      setErrorMessage(
        error.response?.data?.message ?? "No fue posible guardar la cuenta.",
      );
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
    setIsFormOpen(false);
    setEditingAccount(null);
    setSuccessMessage(
      result.message ??
        (editingAccount
          ? "La cuenta se actualizó correctamente."
          : "La cuenta se creó correctamente."),
    );
    setIsLoading(true);

    try {
      const accountList = await getAccounts();
      if (!Array.isArray(accountList)) {
        throw new Error("La respuesta de cuentas no tiene un formato válido.");
      }
      setAccounts(accountList);
    } catch (error) {
      console.error("Error al actualizar la lista de cuentas:", error);
      setErrorMessage(
        "La operación se realizó, pero no se pudo actualizar la lista. Recarga la página.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleToggleStatus(account) {
    setUpdatingStatusId(account.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = account.isActived
        ? await deactivateAccount(account.id)
        : await activateAccount(account.id);

      if (!result.account || typeof result.account.isActived !== "boolean") {
        throw new Error("La respuesta de cambio de estado no es válida.");
      }

      setAccounts((currentAccounts) =>
        currentAccounts.map((currentAccount) =>
          currentAccount.id === account.id ? result.account : currentAccount,
        ),
      );
      setSuccessMessage(
        result.message ??
          `La cuenta se ${result.account.isActived ? "activó" : "desactivó"} correctamente.`,
      );
    } catch (error) {
      console.error("Error al cambiar el estado de la cuenta:", error);
      setErrorMessage(
        error.response?.data?.message ??
          "No fue posible cambiar el estado de la cuenta.",
      );
    } finally {
      setUpdatingStatusId(null);
    }
  }

  async function handleDelete(account) {
    const confirmed = window.confirm(
      `¿Deseas eliminar la cuenta de ${account.username}?`,
    );
    if (!confirmed) {
      return;
    }

    setDeletingId(account.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = await deleteAccount(account.id);
      setAccounts((currentAccounts) =>
        currentAccounts.filter((currentAccount) => currentAccount.id !== account.id),
      );
      setSuccessMessage(result.message ?? "La cuenta se eliminó correctamente.");
    } catch (error) {
      console.error("Error al eliminar la cuenta:", error);
      setErrorMessage(
        error.response?.data?.message ?? "No fue posible eliminar la cuenta.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <Layout>
      <main className="accounts-page">
        <header className="accounts-page-header">
          <div>
            <p className="accounts-eyebrow">ADMINISTRACIÓN</p>
            <h1>Cuentas de usuario</h1>
            <p className="accounts-description">
              Crea, consulta y administra las cuentas de acceso.
            </p>
          </div>
          <button
            className="accounts-button"
            type="button"
            onClick={startCreate}
            disabled={isLoading || roles.length === 0}
          >
            Nueva cuenta
          </button>
        </header>

        {errorMessage && !isFormOpen && (
          <p className="accounts-message is-error" role="alert">
            {errorMessage}
          </p>
        )}
        {successMessage && (
          <p className="accounts-message is-success" role="status">
            {successMessage}
          </p>
        )}

        {isFormOpen && (
          <AccountsForm
            key={editingAccount?.id ?? "new-account"}
            account={editingAccount}
            roles={roles}
            isSaving={isSaving}
            error={errorMessage}
            onSubmit={handleSave}
            onCancel={closeForm}
          />
        )}

        <AccountsList
          accounts={accounts}
          roles={roles}
          isLoading={isLoading}
          deletingId={deletingId}
          updatingStatusId={updatingStatusId}
          onEdit={startEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      </main>
    </Layout>
  );
}

export default AccountsManager;