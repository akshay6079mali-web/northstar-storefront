import type { Product } from '@/services/contracts';

type ProductImageSource = Pick<Product, 'image' | 'images'>;

/**
 * Resolve a root-relative public asset (e.g. "/images/products/terra-vase.jpg")
 * against the deployment base path. Keeps absolute and data URLs untouched so
 * the same data works at "/" locally and under a sub-path such as
 * "/northstar-storefront/" on GitHub Pages.
 */
export function assetUrl(path: string): string {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

/** Primary image source, configurable per product in the mock data. */
export function getProductImage(product: ProductImageSource): string {
  return product.image?.trim() || product.images[0] || '';
}

/** Primary image first, followed by any additional gallery views. */
export function getProductGallery(product: ProductImageSource): string[] {
  const primary = getProductImage(product);
  return [...new Set([primary, ...product.images].filter(Boolean))];
}
