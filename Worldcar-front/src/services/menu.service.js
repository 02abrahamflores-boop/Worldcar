import api from "../config/axios.js";

export async function getMenu() {
  const { data } = await api.get("api/menu");

  return data;
}