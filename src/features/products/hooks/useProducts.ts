import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { productService } from '@/services';
import type { ProductFilters } from '@/services/contracts';

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: ({ signal }) => productService.getProducts(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: ({ signal }) => productService.getProductBySlug(slug ?? '', signal),
    enabled: Boolean(slug),
  });
}

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: ({ signal }) => productService.getFeaturedProducts(limit, signal),
  });
}

export function useNewArrivals(limit = 4) {
  return useQuery({
    queryKey: ['products', 'new', limit],
    queryFn: ({ signal }) => productService.getNewArrivals(limit, signal),
  });
}

export function useRelatedProducts(slug: string | undefined, limit = 4) {
  return useQuery({
    queryKey: ['products', 'related', slug, limit],
    queryFn: ({ signal }) => productService.getRelatedProducts(slug ?? '', limit, signal),
    enabled: Boolean(slug),
  });
}
