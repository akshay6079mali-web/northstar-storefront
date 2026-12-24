import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';
import type { Category } from '@/services/contracts';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className={cn(
        'group relative flex h-64 overflow-hidden rounded-lg border border-line bg-stone-100 focus-visible:outline-offset-4',
        className,
      )}
    >
      <ProductImage
        src={category.image}
        alt=""
        name={category.name}
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
        <div>
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">
            {category.productCount} pieces
          </p>
          <h3 className="text-xl font-medium tracking-tight">{category.name}</h3>
          <p className="mt-1 hidden text-xs leading-5 text-white/75 sm:block">
            {category.description}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-ink">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
