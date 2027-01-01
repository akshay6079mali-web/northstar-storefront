import { formatPrice } from '@/lib/price';
import { cn } from '@/lib/utils';
import type { Product } from '@/services/contracts';

interface PriceProps {
  product: Pick<Product, 'price' | 'compareAtPrice'>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Price({ product, size = 'md', className }: PriceProps) {
  const sizeClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-base';

  return (
    <div className={cn('flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0', className)}>
      <span className={cn('min-w-0 font-medium tabular-nums text-ink', sizeClass)}>
        {formatPrice(product.price)}
      </span>
      {product.compareAtPrice && product.compareAtPrice > product.price ? (
        <span className="min-w-0 text-xs text-muted line-through decoration-[1.5px] tabular-nums">
          {formatPrice(product.compareAtPrice)}
        </span>
      ) : null}
    </div>
  );
}
