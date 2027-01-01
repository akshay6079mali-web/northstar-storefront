import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { ProductImage } from '@/components/ui/ProductImage';
import { Price } from '@/components/product/Price';
import { RatingStars } from '@/components/ui/RatingStars';
import { getProductImage } from '@/lib/images';
import { cn } from '@/lib/utils';
import type { Product } from '@/services/contracts';
import { useCartStore } from '@/store/cartStore';
import { useUiStore } from '@/store/uiStore';

interface ProductCardProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const addToast = useUiStore((state) => state.addToast);
  const discount =
    product.discount ||
    (product.compareAtPrice
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100,
        )
      : 0);

  function handleAdd() {
    addItem(product);
    addToast({
      title: 'Added to your bag',
      description: product.name,
      tone: 'success',
    });
    openCart();
  }

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-lg bg-stone-100">
        <Link
          to={`/products/${product.slug}`}
          className="block"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProductImage
            src={getProductImage(product)}
            alt=""
            name={product.name}
            className="aspect-[4/5] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 ? <Badge tone="accent">−{discount}%</Badge> : null}
          {product.isNew ? <Badge>New</Badge> : null}
          {product.stock > 0 && product.stock <= 5 ? (
            <Badge tone="danger">Low stock</Badge>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={product.stock === 0}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-line bg-surface text-ink opacity-0 shadow-sm transition-all duration-200 hover:bg-accent hover:text-white focus-visible:translate-y-0 focus-visible:opacity-100 disabled:hidden group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <p className="mb-1 text-[11px] uppercase tracking-[0.14em] text-muted">
              {product.categorySlug}
            </p>
            <h3 className="text-[15px] font-medium leading-snug">
              <Link
                to={`/products/${product.slug}`}
                className="transition-colors hover:text-accent"
              >
                {product.name}
              </Link>
            </h3>
          </div>
          <div className="min-w-0 sm:shrink-0 sm:pt-0.5">
            <Price product={product} size="sm" />
          </div>
        </div>
        <div className="mt-2.5 flex flex-col gap-2 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="w-full text-xs font-medium text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent disabled:cursor-not-allowed disabled:opacity-50 min-[400px]:w-auto sm:hidden"
            aria-label={`Add ${product.name} to bag`}
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
