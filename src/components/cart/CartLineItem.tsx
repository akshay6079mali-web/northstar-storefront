import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatPrice } from '@/lib/region';
import { cn } from '@/lib/utils';
import type { CartItem } from '@/services/contracts';
import { useCurrencyStore } from '@/store/currencyStore';

interface CartLineItemProps {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
  compact?: boolean;
  onNavigate?: () => void;
}

export function CartLineItem({
  item,
  onQuantityChange,
  onRemove,
  compact = false,
  onNavigate,
}: CartLineItemProps) {
  const currency = useCurrencyStore((state) => state.currency);

  return (
    <div className={cn('flex gap-4', compact ? 'py-4' : 'py-6')}>
      <Link
        to={`/products/${item.slug}`}
        onClick={onNavigate}
        className="shrink-0 overflow-hidden rounded border border-line bg-stone-100"
      >
        <ProductImage
          src={item.image}
          alt=""
          name={item.name}
          width={compact ? 72 : 96}
          height={compact ? 90 : 120}
          showLabel={false}
          className={compact ? 'h-[90px] w-[72px]' : 'h-28 w-24'}
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/products/${item.slug}`}
              onClick={onNavigate}
              className="line-clamp-2 text-sm font-medium leading-snug transition-colors hover:text-accent"
            >
              {item.name}
            </Link>
            <p className="mt-1 text-xs text-muted">{formatPrice(item.price, currency)} each</p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.name} from bag`}
            className="shrink-0 p-1 text-muted transition-colors hover:text-danger"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <QuantityStepper
            value={item.quantity}
            onChange={onQuantityChange}
            max={item.stock}
            size="sm"
            label={`${item.name} quantity`}
          />
          <p className="text-sm font-medium tabular-nums">
            {formatPrice(item.price * item.quantity, currency)}
          </p>
        </div>
      </div>
    </div>
  );
}
