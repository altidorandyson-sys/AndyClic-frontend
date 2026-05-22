import api, { setAuthToken } from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Informations personnelles (utilisées pour debug ou signature)
export const DEV_NAME = "Marc-Andyson Louis Altidor";
export const DEV_EMAIL = "altidorandyson@gmail.com";

export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    const { token, user } = response.data;

    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    setAuthToken(token);

    return { success: true, user };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Erreur de connexion',
    };
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    const { token, user } = response.data;

    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    setAuthToken(token);

    return { success: true, user };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Erreur d’inscription',
    };
  }
};

export const logout = async () => {
  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');
  setAuthToken(null);
};
