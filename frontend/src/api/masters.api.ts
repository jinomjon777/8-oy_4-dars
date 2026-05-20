import api from './axios';
import type { PaginatedMasters, Master } from '../types';

export interface MastersQuery {
  category?: string;
  city?: string;
  minRating?: number;
  page?: number;
  limit?: number;
}

export const mastersApi = {
  getAll: (params?: MastersQuery) =>
    api.get<PaginatedMasters>('/masters', { params }),
  getById: (id: number) =>
    api.get<{ master: Master; reviews: any[] }>(`/masters/${id}`),
  updateProfile: (data: any) =>
    api.put('/masters/profile/update', data),
  getMyOrders: (status?: string) =>
    api.get('/masters/my/orders', { params: status ? { status } : {} }),
};
