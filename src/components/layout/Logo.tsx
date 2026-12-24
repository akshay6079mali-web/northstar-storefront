import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="Northstar — home"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:rotate-45">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.5c.45 6.37 4.13 10.05 10.5 10.5-6.37.45-10.05 4.13-10.5 10.5C11.55 16.13 7.87 12.45 1.5 12 7.87 11.55 11.55 7.87 12 1.5Z" />
        </svg>
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.04em] text-ink">northstar</span>
    </Link>
  );
}
