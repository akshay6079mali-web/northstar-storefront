import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, PackageCheck, Recycle, Sparkles } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { ProductImage } from '@/components/ui/ProductImage';
import { usePageTitle } from '@/hooks/usePageTitle';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from '@/lib/cart-calculations';
import { formatPrice } from '@/lib/price';

type InfoKind = 'about' | 'shipping-returns' | 'privacy';

const content: Record<
  InfoKind,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { title: string; body: string }[];
  }
> = {
  about: {
    eyebrow: 'Our story',
    title: 'A quieter way to buy.',
    intro:
      'Northstar is a small, independent storefront with a simple belief: the things we live with should be useful, honest and made to last. We choose fewer pieces, and choose them well.',
    sections: [
      {
        title: 'How we choose',
        body: 'Every piece begins with a question: does it solve something real? We look for honest materials, thoughtful details and makers who care about the long life of what they produce. Trends are not part of the brief.',
      },
      {
        title: 'Made with care',
        body: 'We work with small studios and family-run workshops. Our furniture is built from traceable timber, our textiles from natural fibres, and our packaging from recycled paper. Where we can do better, we keep working at it.',
      },
      {
        title: 'Built to stay',
        body: 'A considered object should feel at home for years, not seasons. That is why our range is small, our quality standards are high, and our guarantee is two years on every piece.',
      },
    ],
  },
  'shipping-returns': {
    eyebrow: 'Practical matters',
    title: 'Shipping & returns.',
    intro:
      'Every order is packed by hand in our studio. Here is what to expect, and what to do if something is not quite right.',
    sections: [
      {
        title: 'Delivery',
        body: `Orders leave within 1–2 business days. Standard delivery takes 3–6 business days. Shipping is ${formatPrice(STANDARD_SHIPPING)} and complimentary on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}. Larger furniture items may take 2–3 weeks and will be scheduled with you directly.`,
      },
      {
        title: 'Returns',
        body: 'If a piece is not right, return it unused in its original packaging within 30 days of delivery. Email hello@northstar.co with your order number and we will arrange the rest. Refunds are processed within five business days of receipt.',
      },
      {
        title: 'Fragile & oversized items',
        body: 'Furniture and glassware are checked before dispatch and protected for transit. In the unlikely event of damage, send us a photo within 48 hours and we will replace or refund it.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Your data',
    title: 'Privacy, plainly.',
    intro:
      'This is a frontend demonstration store. It has no backend, no analytics and no third-party tracking. Everything you enter stays in your own browser.',
    sections: [
      {
        title: 'What is stored',
        body: 'Your cart, session and demo orders are saved in localStorage under the northstar.cart, northstar.auth and northstar.mock.orders keys. Clearing your browser storage removes them completely.',
      },
      {
        title: 'Payment details',
        body: 'The checkout flow is a simulation. No card data is transmitted or stored, and no payment is taken. Please use only the demo card details if you wish to test the flow.',
      },
      {
        title: 'Contact',
        body: 'Questions about this demo or the privacy approach can go to hello@northstar.co. In a production build, this policy would be reviewed by legal and updated to reflect real data practices.',
      },
    ],
  },
};

const aboutValues = [
  {
    icon: Leaf,
    title: 'Natural materials',
    text: 'Traceable, durable and chosen to age well.',
  },
  {
    icon: PackageCheck,
    title: 'Small batches',
    text: 'Made deliberately, with less waste.',
  },
  { icon: Recycle, title: 'Recycled packaging', text: 'Plastic-free wherever possible.' },
  { icon: Sparkles, title: 'Made to keep', text: 'A two-year guarantee on every piece.' },
];

export function InfoPage({ kind }: { kind: InfoKind }) {
  const page = content[kind];
  usePageTitle(page.title);

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">{page.eyebrow}</span>
        </nav>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          {page.eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{page.intro}</p>

        {kind === 'about' ? (
          <div className="mt-10 overflow-hidden rounded-lg">
            <ProductImage
              src="/images/products/koto-oak-side-table.jpg"
              alt="A still life featuring the Koto Oak Side Table"
              name="Koto Oak Side Table"
              className="aspect-[16/9] w-full"
            />
          </div>
        ) : null}

        <div className="mt-12 divide-y divide-line border-y border-line">
          {page.sections.map((section, index) => (
            <section
              key={section.title}
              className="grid gap-3 py-8 sm:grid-cols-[48px_1fr]"
            >
              <span className="text-xs tabular-nums text-muted">0{index + 1}</span>
              <div>
                <h2 className="text-lg font-medium tracking-[-0.02em]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted">{section.body}</p>
              </div>
            </section>
          ))}
        </div>

        {kind === 'about' ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {aboutValues.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-surface p-5">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="mt-3 text-sm font-medium">{title}</h2>
                <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-12 rounded-lg bg-sand p-7 sm:p-9">
          <h2 className="text-xl font-medium tracking-[-0.03em]">
            Still have a question?
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
            We answer every message ourselves, Monday to Friday. Drop us a line and we
            will get back to you within one business day.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="mailto:hello@northstar.co"
              className="inline-flex h-11 items-center rounded bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              hello@northstar.co
            </a>
            <LinkButton to="/products" variant="outline">
              Browse the collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
