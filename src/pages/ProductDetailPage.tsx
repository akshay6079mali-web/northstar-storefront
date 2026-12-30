import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductCard } from '@/components/product/ProductCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/States';
import { PageSkeleton } from '@/components/ui/Skeletons';
import { Price } from '@/components/product/Price';
import { RatingStars } from '@/components/ui/RatingStars';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useProduct, useRelatedProducts } from '@/features/products/hooks/useProducts';
import { usePageTitle } from '@/hooks/usePageTitle';
import { formatPrice } from '@/lib/region';
import { getProductGallery } from '@/lib/images';
import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';
import { useUiStore } from '@/store/uiStore';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const productQuery = useProduct(slug);
  const relatedQuery = useRelatedProducts(slug, 4);
  const categories = useCategories();
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const addToast = useUiStore((state) => state.addToast);
  const currency = useCurrencyStore((state) => state.currency);
  const [quantity, setQuantity] = useState(1);
  const product = productQuery.data;
  usePageTitle(product?.name ?? 'Product');

  if (productQuery.isLoading) return <PageSkeleton />;

  if (productQuery.isError) {
    return (
      <div className="container-page py-20">
        <ErrorState
          title="This piece is out of reach"
          message="We could not load this product. Please try again."
          onRetry={() => void productQuery.refetch()}
        />
      </div>
    );
  }

  if (!product) return <NotFoundPage />;

  const category = categories.data?.find((item) => item.slug === product.categorySlug);
  const inStock = product.stock > 0;
  const discount =
    product.discount ||
    (product.compareAtPrice
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100,
        )
      : 0);

  function handleAddToCart() {
    if (!product) return;
    addItem(product, quantity);
    addToast({
      title: 'Added to your bag',
      description: `${quantity} Ã— ${product.name}`,
      tone: 'success',
    });
    openCart();
  }

  function handleBuyNow() {
    if (!product) return;
    addItem(product, quantity);
    navigate('/checkout');
  }

  return (
    <div className="container-page py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-7 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3 w-3" />
          </li>
          <li>
            <Link to="/products" className="transition-colors hover:text-ink">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3 w-3" />
          </li>
          <li>
            <Link
              to={`/products?category=${product.categorySlug}`}
              className="capitalize transition-colors hover:text-ink"
            >
              {category?.name ?? product.categorySlug}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3 w-3" />
          </li>
          <li className="max-w-[16rem] truncate text-ink" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:gap-24">
        <ProductGallery images={getProductGallery(product)} productName={product.name} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-wrap items-center gap-2">
            {product.isNew ? <Badge tone="accent">New arrival</Badge> : null}
            {discount > 0 ? <Badge>Save {discount}%</Badge> : null}
          </div>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            {category?.name ?? product.categorySlug}
          </p>
          <h1 className="mt-2 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
              showValue
            />
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span className="text-xs text-muted">
              {product.stock > 5
                ? 'In stock, ready to ship'
                : product.stock > 0
                  ? `Only ${product.stock} left`
                  : 'Currently out of stock'}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Price product={product} size="lg" />
            {discount > 0 && product.compareAtPrice ? (
              <span className="rounded bg-accent-soft px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
                You save {formatPrice(product.compareAtPrice - product.price, currency)}
              </span>
            ) : null}
          </div>

          <p className="mt-6 text-sm leading-7 text-muted">{product.description}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="flex h-12 items-center rounded border border-line sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                disabled={quantity <= 1}
                className="flex h-full w-10 items-center justify-center text-muted transition-colors hover:text-ink disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                className="flex-1 text-center text-sm font-medium tabular-nums"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
                disabled={quantity >= product.stock}
                className="flex h-full w-10 items-center justify-center text-muted transition-colors hover:text-ink disabled:opacity-30"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="flex-1 sm:min-w-0"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {inStock ? 'Add to bag' : 'Out of stock'}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleBuyNow}
              disabled={!inStock}
              className="hidden sm:inline-flex"
            >
              Buy now
            </Button>
          </div>

          <div className="mt-8 grid gap-3 border-y border-line py-5 text-xs text-muted sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 text-accent" aria-hidden="true" />
              Free shipping on orders over {formatPrice(75, currency)}
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="h-4 w-4 text-accent" aria-hidden="true" />
              30-day easy returns
            </div>
            <div className="flex items-center gap-2.5">
              <PackageCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Packed with recycled materials
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              2-year quality guarantee
            </div>
          </div>

          <div className="mt-7">
            <h2 className="text-sm font-medium">Why we chose it</h2>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2.5 text-sm text-muted"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <details className="mt-6 border-t border-line py-4">
            <summary className="cursor-pointer list-none text-sm font-medium marker:hidden">
              <span className="flex items-center justify-between">
                Materials & care
                <Plus className="h-4 w-4 text-muted" aria-hidden="true" />
              </span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-muted">
              Made with care from responsibly sourced materials. Wipe clean with a soft,
              damp cloth. Avoid harsh chemicals. Full care instructions are included with
              every order.
            </p>
          </details>
          <details className="border-t border-line py-4">
            <summary className="cursor-pointer list-none text-sm font-medium marker:hidden">
              <span className="flex items-center justify-between">
                Shipping & returns
                <Plus className="h-4 w-4 text-muted" aria-hidden="true" />
              </span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-muted">
              Orders leave our studio within 1â€“2 business days. Shipping is free over {formatPrice(75, currency)}.
              Return unused pieces in their original packaging within 30 days.
            </p>
          </details>
        </div>
      </div>

      <section
        className="mt-20 border-t border-line pt-14"
        aria-labelledby="related-heading"
      >
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Continue exploring
            </p>
            <h2
              id="related-heading"
              className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl"
            >
              You may also like
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden items-center gap-1 text-xs font-medium text-ink hover:text-accent sm:flex"
          >
            Shop all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        {relatedQuery.isLoading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="skeleton aspect-[4/5] rounded-lg" />
            ))}
          </div>
        ) : relatedQuery.data && relatedQuery.data.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-5">
            {relatedQuery.data.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">No related pieces at the moment.</p>
        )}
      </section>
    </div>
  );
}

