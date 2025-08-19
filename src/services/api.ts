import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Asume que la API corre en el puerto 3000
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
