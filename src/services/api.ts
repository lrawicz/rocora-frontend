import axios from 'axios';
import { getToken, checkToken } from './authService';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Asume que la API corre en el puerto 3000
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    checkToken(); // Check if the token is expired
    if (getToken()) config.headers.Authorization = `Bearer ${getToken()}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
