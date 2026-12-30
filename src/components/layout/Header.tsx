import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { CurrencySelector } from '@/components/layout/CurrencySelector';
import { Logo } from '@/components/layout/Logo';
import { useLockBodyScroll } from '@/hooks/useUi';
import { formatPrice } from '@/lib/region';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';
import { useCartCount } from '@/features/cart/hooks/useCart';
import { useUiStore } from '@/store/uiStore';

const navLinks = [
  { label: 'Shop all', to: '/products' },
  { label: 'Furniture', to: '/products?category=furniture' },
  { label: 'Lighting', to: '/products?category=lighting' },
  { label: 'Tableware', to: '/products?category=tableware' },
  { label: 'Textiles', to: '/products?category=textiles' },
  { label: 'Objects', to: '/products?category=objects' },
  { label: 'Stationery', to: '/products?category=stationery' },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen);
  const setMobileMenuOpen = useUiStore((state) => state.setMobileMenuOpen);
  const openCart = useCartStore((state) => state.openCart);
  const itemCount = useCartCount();
  const user = useAuthStore((state) => state.user);
  const currency = useCurrencyStore((state) => state.currency);

  useLockBodyScroll(mobileMenuOpen);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search, setMobileMenuOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setMobileMenuOpen]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    setMobileMenuOpen(false);
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
  }

  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-[11px] font-medium tracking-[0.08em] text-white/90">
        Complimentary shipping on orders over {formatPrice(75, currency)}
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <div className="flex min-w-0 flex-1 items-center gap-2 lg:gap-8">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-100 lg:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <Logo />
            <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={cn(
                    'text-[13px] font-medium text-muted transition-colors hover:text-ink',
                    location.pathname === link.to &&
                      location.search === (link.to.split('?')[1] ? `?${link.to.split('?')[1]}` : '') &&
                      'text-ink',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="relative hidden w-64 xl:block"
          >
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search the collection"
              aria-label="Search products"
              className="h-10 w-full rounded-full border border-line bg-surface pl-10 pr-4 text-xs text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <CurrencySelector />
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-100 xl:hidden"
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
              aria-controls="mobile-search"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
            <Link
              to={user ? '/account' : '/login'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-100"
              aria-label={user ? 'Your account' : 'Sign in'}
            >
              <UserRound className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-stone-100"
              aria-label={`Open cart${itemCount ? `, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}` : ''}`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              {itemCount > 0 ? (
                <span className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-bold text-white">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div id="mobile-search" className="border-t border-line bg-surface px-5 py-3 xl:hidden">
            <form onSubmit={handleSearch} role="search" className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search the collection"
                aria-label="Search products"
                autoFocus
                className="h-11 w-full rounded-full border border-line bg-canvas pl-10 pr-4 text-sm focus:border-accent focus:outline-none"
              />
            </form>
          </div>
        ) : null}

        {mobileMenuOpen ? (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-line bg-canvas px-5 py-5 lg:hidden"
          >
            <div className="grid gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="rounded px-2 py-3 text-base font-medium text-ink transition-colors hover:bg-stone-100"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-2 border-t border-line" />
              <Link
                to={user ? '/account' : '/login'}
                className="rounded px-2 py-3 text-base text-muted transition-colors hover:bg-stone-100 hover:text-ink"
              >
                {user ? 'Account' : 'Sign in'}
              </Link>
              <Link
                to="/orders"
                className="rounded px-2 py-3 text-base text-muted transition-colors hover:bg-stone-100 hover:text-ink"
              >
                Orders
              </Link>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}

