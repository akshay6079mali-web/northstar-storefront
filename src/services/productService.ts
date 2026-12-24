import type { Paginated, Product, ProductFilters, SortOption } from '@/services/contracts';

export interface ProductService {
  getProducts(filters?: ProductFilters, signal?: AbortSignal): Promise<Paginated<Product>>;
  getProductBySlug(slug: string, signal?: AbortSignal): Promise<Product | null>;
  getFeaturedProducts(limit?: number, signal?: AbortSignal): Promise<Product[]>;
  getNewArrivals(limit?: number, signal?: AbortSignal): Promise<Product[]>;
  getRelatedProducts(slug: string, limit?: number, signal?: AbortSignal): Promise<Product[]>;
}

export type { Paginated, Product, ProductFilters, SortOption };
