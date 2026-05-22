import axios from 'axios';

// URL publique du backend Render
const API_URL = 'https://andylic-backend.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;
