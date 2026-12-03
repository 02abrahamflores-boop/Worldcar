import axios from "axios";

export const URL_BASE = import.meta.env.API_URL;

const api = axios.create({
  baseURL: URL_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;