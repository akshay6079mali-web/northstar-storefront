import { apiClient } from '@/services/api/apiClient';
import type { Category } from '@/services/contracts';
import type { CategoryService } from '@/services/categoryService';

export const categoryServiceHttp: CategoryService = {
  // TODO(backend): GET /categories
  async getCategories(signal) {
    return apiClient.get<Category[]>('/categories', signal);
  },

  // TODO(backend): GET /categories/:slug
  async getCategoryBySlug(slug, signal) {
    return apiClient.get<Category>(`/categories/${encodeURIComponent(slug)}`, signal);
  },
};
