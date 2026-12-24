import { useQuery } from '@tanstack/react-query';
import { categoryService } from '@/services';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: ({ signal }) => categoryService.getCategories(signal),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategory(slug: string | undefined) {
  return useQuery({
    queryKey: ['category', slug],
    queryFn: ({ signal }) => categoryService.getCategoryBySlug(slug ?? '', signal),
    enabled: Boolean(slug),
  });
}
