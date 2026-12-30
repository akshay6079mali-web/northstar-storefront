import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/region';
import type { Product } from '@/services/contracts';
import { useCurrencyStore } from '@/store/currencyStore';

interface PriceProps {
  product: Pick<Product, 'price' | 'compareAtPrice'>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Price({ product, size = 'md', className }: PriceProps) {
  const currency = useCurrencyStore((state) => state.currency);
  const sizeClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-base';

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span className={cn('font-medium tabular-nums text-ink', sizeClass)}>
        {formatPrice(product.price, currency)}
      </span>
      {product.compareAtPrice && product.compareAtPrice > product.price ? (
        <span className="text-xs text-muted line-through tabular-nums">
          {formatPrice(product.compareAtPrice, currency)}
        </span>
      ) : null}
    </div>
  );
}
