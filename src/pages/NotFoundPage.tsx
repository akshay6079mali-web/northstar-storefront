import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { usePageTitle } from '@/hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="container-page flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-100">
        <Compass className="h-6 w-6 text-muted" aria-hidden="true" />
      </div>
      <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
        This path leads nowhere.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-muted">
        The page may have moved, or the link might be out of date. Let us point you back
        toward something good.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton to="/">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </LinkButton>
        <LinkButton to="/products" variant="outline">
          Browse the collection
        </LinkButton>
      </div>
      <p className="mt-10 text-xs text-muted">
        Need a hand?{' '}
        <Link to="/about" className="link-underline">
          Get in touch
        </Link>
      </p>
    </div>
  );
}
