import axios from "axios";

const api = axios.create({
  baseURL: "https://digi-backend-d52j.onrender.com/api", // backend running port
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
