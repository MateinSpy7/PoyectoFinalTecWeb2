import axios from 'axios';

export const TOKEN_KEY = 'cp_token';
export const USER_KEY = 'cp_user';
export const LOGOUT_EVENT = 'auth:logout';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Adjunta el JWT en cada petición
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el token expira o es inválido, se cierra la sesión
http.interceptors.response.use(
  (r) => r,
  (error) => {
    const isLogin = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLogin) {
      window.dispatchEvent(new Event(LOGOUT_EVENT));
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor';
    return (error.response.data as { message?: string })?.message ?? 'Ocurrió un error inesperado';
  }
  return 'Ocurrió un error inesperado';
}

export default http;
