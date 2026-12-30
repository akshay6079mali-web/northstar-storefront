import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, PackageCheck, RotateCcw, ShieldCheck } from 'lucide-react';
import { CategoryCard } from '@/components/product/CategoryCard';
import { ProductCard } from '@/components/product/ProductCard';
import { LinkButton } from '@/components/ui/Button';
import { ProductImage } from '@/components/ui/ProductImage';
import { ErrorState } from '@/components/ui/States';
import { ProductCardSkeleton } from '@/components/ui/Skeletons';
import { useCategories } from '@/features/products/hooks/useCategories';
import {
  useFeaturedProducts,
  useNewArrivals,
} from '@/features/products/hooks/useProducts';
import { usePageTitle } from '@/hooks/usePageTitle';
import { formatPrice, type Currency } from '@/lib/region';
import { useCurrencyStore } from '@/store/currencyStore';

function getValues(currency: Currency) {
  return [
    {
      icon: PackageCheck,
      title: `Free shipping over ${formatPrice(75, currency)}`,
      text: 'Delivered with care',
    },
    { icon: RotateCcw, title: '30-day returns', text: 'No questions asked' },
    { icon: Leaf, title: 'Thoughtfully made', text: 'Better materials, less waste' },
    { icon: ShieldCheck, title: 'Secure checkout', text: 'Your data stays yours' },
  ];
}

function ProductRowSkeleton({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function HomePage() {
  usePageTitle();
  const currency = useCurrencyStore((state) => state.currency);
  const values = getValues(currency);
  const categories = useCategories();
  const featured = useFeaturedProducts(4);
  const newArrivals = useNewArrivals(4);

  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
          <div className="max-w-xl animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                The considered edit Â· 2026
              </p>
            </div>
            <h1 className="text-[2.65rem] font-medium leading-[1.03] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[4.2rem]">
              Fewer things.
              <br />
              <span className="text-muted">Better chosen.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-[15px]">
              Objects with honest materials and quiet presence. Made to be used every day,
              and kept for years to come.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton to="/products" size="lg">
                Explore the collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <Link
                to="/about"
                className="inline-flex h-12 items-center justify-center px-5 text-sm font-medium text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
              >
                Our philosophy
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                {[
                  { src: '/images/products/terra-vase.jpg', name: 'Terra Vase' },
                  {
                    src: '/images/products/field-notes-journal.jpg',
                    name: 'Field Notes Journal',
                  },
                  { src: '/images/products/cedar-candle.jpg', name: 'Cedar Candle' },
                ].map(({ src, name }) => (
                  <ProductImage
                    key={src}
                    src={src}
                    alt=""
                    name={name}
                    width={32}
                    height={32}
                    showLabel={false}
                    className="h-8 w-8 rounded-full border-2 border-sand"
                  />
                ))}
              </div>
              <p className="text-[11px] leading-5 text-muted">
                <span className="font-medium text-ink">4.8 / 5</span> from 2,000+
                considered homes
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-lg bg-[#e5e1d8]">
              <ProductImage
                src="/images/hero/hero.jpg"
                alt="The Fold Lounge Chair in a calm, sunlit interior"
                name="The Fold Lounge Chair"
                priority
                className="aspect-[5/4] w-full sm:aspect-[4/3]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="rounded bg-surface/95 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                    The lounge edit
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    The Fold Lounge Chair
                  </p>
                  <Link
                    to="/products/fold-lounge-chair"
                    className="mt-1 inline-flex items-center gap-1 text-xs text-accent"
                  >
                    Discover <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
                <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                  Made in small batches
                </span>
              </div>
            </div>
            <div className="absolute -left-4 top-8 hidden h-24 w-24 overflow-hidden rounded-lg border border-white/60 bg-surface shadow-soft lg:block">
              <ProductImage
                src="/images/products/arc-table-lamp.jpg"
                alt=""
                name="Arc Table Lamp"
                width={96}
                height={96}
                showLabel={false}
                className="h-full w-full"
              />
            </div>
            <div className="absolute -right-4 bottom-24 hidden rounded-lg border border-line bg-surface px-4 py-3 shadow-soft lg:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                This season
              </p>
              <p className="mt-1 text-xl font-medium tabular-nums">24 pieces</p>
              <p className="text-[11px] text-muted">Chosen, not collected.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface" aria-label="Our promise">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-ink">{title}</p>
                <p className="mt-0.5 text-[11px] text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="container-page py-16 sm:py-20"
        aria-labelledby="categories-heading"
      >
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Browse the house
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl"
            >
              Shop by room and ritual
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-accent sm:flex"
          >
            All categories <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {categories.isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="skeleton h-64 rounded-lg" />
            ))}
          </div>
        ) : categories.isError ? (
          <ErrorState
            title="The collections are taking a moment"
            message="We could not load our categories. Please try again."
            onRetry={() => void categories.refetch()}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.data?.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                className={index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
              />
            ))}
          </div>
        )}
      </section>

      <section className="bg-surface py-16 sm:py-20" aria-labelledby="featured-heading">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Selected with intention
              </p>
              <h2
                id="featured-heading"
                className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl"
              >
                Pieces worth keeping
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-accent sm:flex"
            >
              Shop all products <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {featured.isLoading ? (
            <ProductRowSkeleton count={4} />
          ) : featured.isError ? (
            <ErrorState
              title="We could not load the collection"
              message="Something interrupted the connection. Try once more."
              onRetry={() => void featured.refetch()}
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-5">
              {featured.data?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="mt-8 sm:hidden">
            <LinkButton to="/products" variant="outline" className="w-full">
              Shop all products
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="new-heading">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Just arrived
              </p>
              <h2
                id="new-heading"
                className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl"
              >
                New to the collection
              </h2>
            </div>
            <Link
              to="/products?sort=newest"
              className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-accent sm:flex"
            >
              View new arrivals <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {newArrivals.isLoading ? (
            <ProductRowSkeleton count={4} />
          ) : newArrivals.isError ? (
            <ErrorState
              title="New arrivals are resting"
              message="We could not load the latest pieces. Please try again."
              onRetry={() => void newArrivals.refetch()}
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-5">
              {newArrivals.data?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-lg bg-ink px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -right-8 h-80 w-80 rounded-full border border-white/10" />
          <div className="relative max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
              The Northstar way
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
              Buy less. Choose well.
              <br />
              Make it last.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/65">
              We work with a small circle of makers who share our belief in honest
              material, useful design and a lighter footprint. Every piece has a reason to
              be here.
            </p>
            <LinkButton
              to="/about"
              variant="outline"
              className="mt-7 border-white/25 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink"
            >
              Read our story
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}

