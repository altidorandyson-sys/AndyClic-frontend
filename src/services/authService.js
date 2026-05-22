import axios from 'axios';

// URL de ton backend Render
const API_URL = 'https://andylic-backend.onrender.com/api/auth';

export async function login(email, password) {
  try {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || 'Erreur serveur' };
  }
}

export async function register(email, password) {
  try {
    const response = await axios.post(`${API_URL}/register`, { email, password });
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || 'Erreur serveur' };
  }
}
