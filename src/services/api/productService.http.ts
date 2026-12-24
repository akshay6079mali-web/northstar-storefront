import { apiClient, ApiError } from '@/services/api/apiClient';
import type { Paginated, Product, ProductFilters } from '@/services/contracts';
import type { ProductService } from '@/services/productService';

function buildProductQuery(filters: ProductFilters): string {
  const params = new URLSearchParams();
  if (filters.search) params.set('search', filters.search);
  if (filters.category) params.set('category', filters.category);
  if (filters.minPrice !== undefined) params.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set('maxPrice', String(filters.maxPrice));
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.page) params.set('page', String(filters.page));
  if (filters.pageSize) params.set('pageSize', String(filters.pageSize));
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const productServiceHttp: ProductService = {
  // TODO(backend): GET /products with search, category, price, sort and pagination.
  async getProducts(filters = {}, signal) {
    return apiClient.get<Paginated<Product>>(`/products${buildProductQuery(filters)}`, signal);
  },

  // TODO(backend): GET /products/:slug
  async getProductBySlug(slug, signal) {
    try {
      return await apiClient.get<Product>(`/products/${encodeURIComponent(slug)}`, signal);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  },

  // TODO(backend): GET /products?featured=true&limit=:limit
  async getFeaturedProducts(limit = 8, signal) {
    return apiClient.get<Product[]>(`/products?featured=true&limit=${limit}`, signal);
  },

  // TODO(backend): GET /products?sort=newest&limit=:limit
  async getNewArrivals(limit = 8, signal) {
    return apiClient.get<Product[]>(`/products?sort=newest&limit=${limit}`, signal);
  },

  // TODO(backend): GET /products/:slug/related?limit=:limit
  async getRelatedProducts(slug, limit = 4, signal) {
    return apiClient.get<Product[]>(
      `/products/${encodeURIComponent(slug)}/related?limit=${limit}`,
      signal,
    );
  },
};
