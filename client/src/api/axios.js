import axios from "axios";

const resolveApiBaseUrl = () => {
  const raw = (import.meta.env.VITE_API_URL || "http://localhost:5000/api")
    .trim()
    .replace(/\/+$/, "");

  return raw.endsWith("/api") ? raw : `${raw}/api`;
};

export const TOKEN_STORAGE_KEY = "yatranext_token";

const api = axios.create({
  baseURL: resolveApiBaseUrl(),
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
