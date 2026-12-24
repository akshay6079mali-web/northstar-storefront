import type { Category } from '@/services/contracts';

export interface CategoryService {
  getCategories(signal?: AbortSignal): Promise<Category[]>;
  getCategoryBySlug(slug: string, signal?: AbortSignal): Promise<Category | null>;
}
