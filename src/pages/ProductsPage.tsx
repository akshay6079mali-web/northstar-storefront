import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/States';
import { ProductGridSkeleton } from '@/components/ui/Skeletons';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useDebouncedValue } from '@/hooks/useUi';
import { usePageTitle } from '@/hooks/usePageTitle';
import { formatPrice, type Currency } from '@/lib/region';
import { cn } from '@/lib/utils';
import type { SortOption } from '@/services/contracts';
import { useCurrencyStore } from '@/store/currencyStore';

const PAGE_SIZE = 9;

const priceRanges = [
  { value: '', label: 'Any price' },
  { value: 'under-50', min: 0, max: 49.99 },
  { value: '50-100', min: 50, max: 100 },
  { value: '100-200', min: 100, max: 200 },
  { value: 'over-200', min: 200 },
] as const;

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
];

function getPriceRangeLabel(value: string, currency: Currency): string {
  if (!value) return 'Any price';
  const dash = '\u2013';
  if (value === 'under-50') return `Under ${formatPrice(50, currency)}`;
  if (value === '50-100') return `${formatPrice(50, currency)} ${dash} ${formatPrice(100, currency)}`;
  if (value === '100-200') return `${formatPrice(100, currency)} ${dash} ${formatPrice(200, currency)}`;
  return `${formatPrice(200, currency)} and above`;
}

function isSortOption(value: string): value is SortOption {
  return sortOptions.some((option) => option.value === value);
}

function getPageRange(current: number, total: number): number[] {
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  return [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') ?? '';
  const category = searchParams.get('category') ?? '';
  const priceKey = searchParams.get('price') ?? '';
  const sortParam = searchParams.get('sort') ?? 'newest';
  const sort: SortOption = isSortOption(sortParam) ? sortParam : 'newest';
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);
  const [searchInput, setSearchInput] = useState(searchQuery);
  const currency = useCurrencyStore((state) => state.currency);
  const debouncedSearch = useDebouncedValue(searchInput, 350);

  const categories = useCategories();
  const activeCategory = categories.data?.find((item) => item.slug === category);
  const activePrice = priceRanges.find((range) => range.value === priceKey);
  usePageTitle(activeCategory ? activeCategory.name : 'Shop all');

  const filters = {
    search: debouncedSearch,
    category: category || undefined,
    minPrice: activePrice && 'min' in activePrice ? activePrice.min : undefined,
    maxPrice: activePrice && 'max' in activePrice ? activePrice.max : undefined,
    sort,
    page,
    pageSize: PAGE_SIZE,
  };
  const productsQuery = useProducts(filters);

  useEffect(() => {
    if (debouncedSearch === searchQuery) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch.trim()) next.set('search', debouncedSearch.trim());
    else next.delete('search');
    next.delete('page');
    setSearchParams(next, { replace: true });
  }, [debouncedSearch, searchQuery, searchParams, setSearchParams]);

  function updateFilter(key: string, value: string, resetPage = true) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (resetPage) next.delete('page');
    setSearchParams(next);
  }

  function clearFilters() {
    setSearchInput('');
    setSearchParams({});
  }

  const hasFilters = Boolean(searchQuery || category || priceKey || sort !== 'newest');
  const categoryName = activeCategory?.name ?? 'All products';

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/products" className="transition-colors hover:text-ink">
              Shop
            </Link>
          </li>
          {activeCategory ? (
            <>
              <li aria-hidden="true">/</li>
              <li className="text-ink">{activeCategory.name}</li>
            </>
          ) : null}
        </ol>
      </nav>

      <div className="flex flex-col justify-between gap-5 border-b border-line pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Considered goods
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            {categoryName}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            {activeCategory?.description ??
              'A small collection of useful, honest objects. Browse the full range or narrow things down.'}
          </p>
        </div>
        <p className="text-xs text-muted" aria-live="polite">
          {productsQuery.data
            ? `${productsQuery.data.total} ${productsQuery.data.total === 1 ? 'product' : 'products'}`
            : 'Loading catalogue'}
        </p>
      </div>

      <div className="sticky top-16 z-30 -mx-5 mt-0 border-b border-line bg-canvas/95 px-5 py-4 backdrop-blur-md sm:static sm:mx-0 sm:border-none sm:bg-transparent sm:px-0 sm:py-6 sm:backdrop-blur-none lg:top-[105px]">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by product or material"
              className="input-base h-11 pl-10 pr-4"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <div className="flex items-center gap-2 text-muted sm:hidden">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium">Filter</span>
            </div>
            <div className="col-span-2 grid grid-cols-3 gap-2 sm:flex sm:flex-1">
              <select
                value={category}
                onChange={(event) => updateFilter('category', event.target.value)}
                aria-label="Filter by category"
                className="input-base h-10 cursor-pointer px-3 text-xs sm:w-auto"
              >
                <option value="">All categories</option>
                {categories.data?.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              <select
                value={priceKey}
                onChange={(event) => updateFilter('price', event.target.value)}
                aria-label="Filter by price"
                className="input-base h-10 cursor-pointer px-3 text-xs sm:w-auto"
              >
                {priceRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {getPriceRangeLabel(range.value, currency)}
                  </option>
                ))}
              </select>
              <select
                value={sort}
                onChange={(event) => updateFilter('sort', event.target.value)}
                aria-label="Sort products"
                className="input-base h-10 cursor-pointer px-3 text-xs sm:ml-auto sm:w-auto"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            {hasFilters ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="col-span-2 justify-self-start px-2 text-xs text-muted sm:col-auto"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <section
        className="mt-6 min-h-[30rem] pb-16"
        aria-label="Products"
        aria-busy={productsQuery.isLoading || productsQuery.isFetching}
      >
        <h2 className="sr-only">Products</h2>
        {productsQuery.isLoading ? (
          <ProductGridSkeleton count={6} />
        ) : productsQuery.isError ? (
          <ErrorState
            title="The collection is out of reach"
            message="We could not load the products. Check your connection and try again."
            onRetry={() => void productsQuery.refetch()}
          />
        ) : productsQuery.data?.items.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No pieces match that search"
            description="Try a different word, widen the price range or browse the full collection."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            }
          />
        ) : (
          <>
            <div
              className={cn(
                'grid grid-cols-2 gap-x-4 gap-y-10 transition-opacity duration-200 sm:grid-cols-2 md:grid-cols-3 md:gap-x-5',
                productsQuery.isFetching && 'opacity-60',
              )}
            >
              {productsQuery.data?.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {productsQuery.data && productsQuery.data.totalPages > 1 ? (
              <nav
                aria-label="Product pagination"
                className="mt-14 flex items-center justify-between border-t border-line pt-6"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => updateFilter('page', String(page - 1), false)}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {getPageRange(page, productsQuery.data.totalPages).map((pageNumber, index, all) => {
                    const previous = all[index - 1];
                    return (
                      <span key={pageNumber} className="flex items-center gap-1">
                        {previous && pageNumber - previous > 1 ? (
                          <span className="px-1 text-xs text-muted">â€¦</span>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => updateFilter('page', String(pageNumber), false)}
                          aria-label={`Page ${pageNumber}`}
                          aria-current={pageNumber === page ? 'page' : undefined}
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded text-xs transition-colors',
                            pageNumber === page
                              ? 'bg-ink font-medium text-white'
                              : 'text-muted hover:bg-stone-100 hover:text-ink',
                          )}
                        >
                          {pageNumber}
                        </button>
                      </span>
                    );
                  })}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page >= productsQuery.data.totalPages}
                  onClick={() => updateFilter('page', String(page + 1), false)}
                >
                  Next
                </Button>
              </nav>
            ) : null}
          </>
        )}
      </section>
    </div>
  );
}

