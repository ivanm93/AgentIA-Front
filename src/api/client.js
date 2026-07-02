// src/api/client.js
//
// Cliente centralizado de la API. Agrega el token JWT automáticamente
// a cada request (si existe), y limpia la sesión si el backend
// devuelve 401 (token inválido/expirado).

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      // No usamos react-router acá (este archivo no es un componente),
      // así que redirigimos con window.location -- AuthContext también
      // reacciona al token faltante en su propio chequeo inicial.
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
