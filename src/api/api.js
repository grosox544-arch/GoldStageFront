import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000", // ajusta si tu backend usa /api
  headers: { "Content-Type": "application/json" }
});

// interceptor para añadir token automáticamente (si está en localStorage)
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
