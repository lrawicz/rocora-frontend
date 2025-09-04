
import api from './api';
import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = 'jwt_token';

const isTokenExpired = (token: string): boolean => {
  try {
    const { exp } = jwtDecode<{ exp: number }>(token);
    if (!exp) {
      return true; // Un token sin fecha de expiración no es válido.
    }

    const nowInSeconds = Math.round(Date.now() / 1000);
    const bufferSeconds = 30; // 30 segundos de margen

    if (nowInSeconds >= exp - bufferSeconds) {
      return true;
    }
  } catch (error) {
    return true; // If there's an error decoding, treat it as expired
  }
  return false;
};

export const login = async (username: string, password: string): Promise<void> => {
  try {
    const response = await api.post('/auth/login', { username, password });
    const { token } = response.data;
    localStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.error('Login failed:', error);
    throw error; // Re-throw to be caught by the component
  }
};

export const logout = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = '/login';
};

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token) {
    return false;
  }
  return !isTokenExpired(token);
};

export const checkToken = (): void => {
  const token = getToken();
  if (token && isTokenExpired(token)) {
    logout();
  }
}
