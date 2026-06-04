import type { Category } from '@/types/category';
import { apiClient } from './axios';

export const categoryApi = {
  getAll: () => apiClient.get<Category[]>('/categories').then((r) => r.data),

  create: (name: string) =>
    apiClient.post<Category>('/categories', { name }).then((r) => r.data),

  update: (id: string, name: string) =>
    apiClient.patch<Category>(`/categories/${id}`, { name }).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/categories/${id}`).then((r) => r.data),
};
