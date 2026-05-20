import api from './axios';

export interface CreateOrderPayload {
  categoryId: number;
  title: string;
  masterId?: number;
  description?: string;
  address?: string;
  city?: string;
  scheduledDate?: string;
  clientPhone?: string;
}

export const ordersApi = {
  create: (data: CreateOrderPayload) => api.post('/orders', data),
  getMy: (status?: string) =>
    api.get('/orders/my', { params: status ? { status } : {} }),
  updateStatus: (id: number, status: string, price?: number) =>
    api.put(`/orders/${id}/status`, { status, price }),
  addReview: (orderId: number, rating: number, comment?: string) =>
    api.post('/orders/review', { orderId, rating, comment }),
};
