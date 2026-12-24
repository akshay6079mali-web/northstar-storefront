import type { Category, Paginated, Product, ProductFilters } from '@/services/contracts';
import type { CategoryService } from '@/services/categoryService';
import type { ProductService } from '@/services/productService';
import productsData from '@/services/mock/data/products.json';
import categoriesData from '@/services/mock/data/categories.json';
import { delay } from '@/services/mock/mockUtils';

const products = productsData as Product[];
const categories = categoriesData as Category[];

function sortProducts(list: Product[], sort: ProductFilters['sort']): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'newest':
    default:
      return copy.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }
}

export const productServiceMock: ProductService = {
  async getProducts(filters = {}, signal) {
    await delay(450, signal);
    const {
      search = '',
      category = '',
      minPrice,
      maxPrice,
      sort = 'newest',
      page = 1,
      pageSize = 9,
    } = filters;

    const normalizedSearch = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch) ||
        product.categorySlug.includes(normalizedSearch);
      const matchesCategory = !category || product.categorySlug === category;
      const matchesMin = minPrice === undefined || product.price >= minPrice;
      const matchesMax = maxPrice === undefined || product.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });

    const sorted = sortProducts(filtered, sort);
    const safePageSize = Math.max(1, pageSize);
    const totalPages = Math.max(1, Math.ceil(sorted.length / safePageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * safePageSize;
    const result: Paginated<Product> = {
      items: sorted.slice(start, start + safePageSize),
      total: sorted.length,
      page: safePage,
      pageSize: safePageSize,
      totalPages,
    };
    return result;
  },

  async getProductBySlug(slug, signal) {
    await delay(350, signal);
    return products.find((product) => product.slug === slug) ?? null;
  },

  async getFeaturedProducts(limit = 8, signal) {
    await delay(400, signal);
    return products
      .filter((product) => product.isFeatured)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  },

  async getNewArrivals(limit = 8, signal) {
    await delay(400, signal);
    return [...products]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  },

  async getRelatedProducts(slug, limit = 4, signal) {
    await delay(300, signal);
    const current = products.find((product) => product.slug === slug);
    if (!current) return [];
    return products
      .filter(
        (product) =>
          product.slug !== slug &&
          (product.categorySlug === current.categorySlug || product.isFeatured),
      )
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  },
};

export const categoryServiceMock: CategoryService = {
  async getCategories(signal) {
    await delay(250, signal);
    return [...categories];
  },

  async getCategoryBySlug(slug, signal) {
    await delay(200, signal);
    return categories.find((category) => category.slug === slug) ?? null;
  },
};
