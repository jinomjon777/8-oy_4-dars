import api from './axios';
import type { User } from '../types';

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  role?: string;
  city?: string;
  email?: string;
}

export const authApi = {
  register: (data: RegisterPayload) => api.post('/auth/register', data),
  login: (phone: string, password: string) => api.post('/auth/login', { phone, password }),
  getProfile: () => api.get<{ user: User; masterProfile: any }>('/auth/profile'),
  updateProfile: (data: Partial<User>) => api.put('/auth/profile', data),
};
