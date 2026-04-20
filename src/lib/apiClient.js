import axios from "axios";

// Toutes les routes backend passent par /api (Next Route Handlers).
const apiClient = axios.create({
  baseURL: "/api",
});

apiClient.interceptors.request.use((config) => {
  // En client side, on ajoute le token du localStorage si present.
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default apiClient;
