import http from './http';
import type { AuthResponse, LoginCredentials, User } from '../types';

export const authService = {
  login: (credentials: LoginCredentials) =>
    http.post<AuthResponse>('/auth/login', credentials).then((r) => r.data),

  getUsers: () => http.get<User[]>('/users').then((r) => r.data),
};
