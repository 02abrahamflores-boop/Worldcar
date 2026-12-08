import api from "../config/axios.js";

export async function getAccounts() {
  const { data } = await api.get("api/accounts");
  return data;
}

export async function getRoles() {
  const { data } = await api.get("api/roles");
  return data;
}

export async function createAccount(account) {
  const { data } = await api.post("api/accounts", account);
  return data;
}

export async function updateAccount(id, account) {
  const { data } = await api.put(`api/accounts/${id}`, account);
  return data;
}

export async function activateAccount(id) {
  const { data } = await api.patch(`api/accounts/${id}/activate`);
  return data;
}

export async function deactivateAccount(id) {
  const { data } = await api.patch(`api/accounts/${id}/deactivate`);
  return data;
}

export async function deleteAccount(id) {
  const { data } = await api.delete(`api/accounts/${id}`);
  return data;
}
