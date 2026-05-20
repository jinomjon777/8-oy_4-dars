import api from './axios';
import type { Category } from '../types';

export const categoriesApi = {
  getAll: () => api.get<{ categories: Category[] }>('/categories'),
};
