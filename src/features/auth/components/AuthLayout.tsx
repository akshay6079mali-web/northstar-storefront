import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';

export function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden min-h-[640px] overflow-hidden bg-sand lg:block">
          <ProductImage
            src="/images/products/linen-throw-blanket.jpg"
            alt=""
            name="Linen Throw Blanket"
            showLabel={false}
            className="absolute inset-0 h-full w-full opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10 text-white">
            <Quote className="h-5 w-5 text-white/60" aria-hidden="true" />
            <blockquote className="mt-4 max-w-xs text-xl font-medium leading-snug tracking-[-0.02em]">
              “The things you keep should earn their place.”
            </blockquote>
            <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-white/60">
              The Northstar design notes
            </p>
          </div>
        </div>
        <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="mx-auto max-w-sm">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-medium tracking-[-0.04em]">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
            <div className="mt-8">{children}</div>
            <div className="mt-8 border-t border-line pt-6 text-sm text-muted">
              {footer}
            </div>
            <p className="mt-8 text-[11px] leading-5 text-muted">
              By continuing, you agree to our{' '}
              <Link to="/privacy" className="link-underline">
                privacy policy
              </Link>
              . This is a demo store — no real data is collected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
