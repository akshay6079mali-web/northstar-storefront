import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Button } from '@/components/ui/Button';
import { useUiStore } from '@/store/uiStore';

const shopLinks = [
  { label: 'All products', to: '/products' },
  { label: 'Furniture', to: '/products?category=furniture' },
  { label: 'Lighting', to: '/products?category=lighting' },
  { label: 'Tableware', to: '/products?category=tableware' },
  { label: 'Textiles', to: '/products?category=textiles' },
  { label: 'Objects', to: '/products?category=objects' },
  { label: 'Stationery', to: '/products?category=stationery' },
];

const helpLinks = [
  { label: 'About Northstar', to: '/about' },
  { label: 'Shipping & returns', to: '/shipping-returns' },
  { label: 'Your orders', to: '/orders' },
  { label: 'Your account', to: '/account' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const addToast = useUiStore((state) => state.addToast);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    addToast({
      title: 'You are on the list',
      description: 'Thoughtful updates, occasionally. No noise.',
      tone: 'success',
    });
    setEmail('');
  }

  return (
    <footer className="mt-auto border-t border-line bg-stone-50">
      <div className="container-page">
        <div className="grid gap-12 border-b border-line py-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-20 lg:py-16">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              Considered goods for everyday living. We make space for fewer, better things —
              designed to be used, kept and passed on.
            </p>
            <div className="mt-7 max-w-sm">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                A quieter inbox
              </p>
              <p className="mt-2 text-xs leading-5 text-muted">
                New arrivals, studio notes and the occasional recommendation. Once a month.
              </p>
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  className="h-10 min-w-0 flex-1 rounded border border-line bg-surface px-3 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                <Button type="submit" size="sm" aria-label="Subscribe to newsletter">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-ink">Shop</h2>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-ink">Help</h2>
            <ul className="mt-5 space-y-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="mailto:hello@northstar.co"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Contact us
                </a>
              </li>
            </ul>
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-xs leading-5 text-muted">
                Monday–Friday, 9am–5pm IST
                <br />
                <a
                  href="mailto:hello@northstar.co"
                  className="link-underline text-ink"
                >
                  hello@northstar.co
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Northstar. A frontend demonstration store.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link to="/shipping-returns" className="transition-colors hover:text-ink">
              Shipping & returns
            </Link>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              All systems normal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
