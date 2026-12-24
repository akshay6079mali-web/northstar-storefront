import type { Product } from '@/services/contracts';

type ProductImageSource = Pick<Product, 'image' | 'images'>;

/** Primary image source, configurable per product in the mock data. */
export function getProductImage(product: ProductImageSource): string {
  return product.image?.trim() || product.images[0] || '';
}

/** Primary image first, followed by any additional gallery views. */
export function getProductGallery(product: ProductImageSource): string[] {
  const primary = getProductImage(product);
  return [...new Set([primary, ...product.images].filter(Boolean))];
}
