import api from './api';
import { User, LoginCredentials, RegisterData } from '../types/auth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ key: string }> {
    const response = await api.post('/api/auth/login/', credentials);
    return response.data;
  },

  async register(data: RegisterData): Promise<{ key: string }> {
    const response = await api.post('/api/auth/registration/', data);
    return response.data;
  },

  async logout(): Promise<void> {
    await api.post('/api/auth/logout/');
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/api/users/me/');
    return response.data;
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await api.patch('/api/users/update_profile/', data);
    return response.data;
  },

  async googleLogin(credential: string): Promise<{ key: string }> {
    const response = await api.post('/api/auth/google/', {
      access_token: credential,
    });
    return response.data;
  },
};
