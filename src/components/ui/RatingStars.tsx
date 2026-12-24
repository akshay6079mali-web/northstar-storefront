import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  className?: string;
}

export function RatingStars({
  rating,
  reviewCount,
  size = 'sm',
  showValue = false,
  className,
}: RatingStarsProps) {
  const rounded = Math.round(rating);
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`Rated ${rating} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            aria-hidden="true"
            className={cn(
              size === 'sm' ? 'h-3 w-3' : 'h-4 w-4',
              star <= rounded ? 'fill-accent text-accent' : 'fill-transparent text-line',
            )}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue ? (
        <span className="text-xs font-medium text-ink">{rating.toFixed(1)}</span>
      ) : null}
      {reviewCount !== undefined ? (
        <span className="text-xs text-muted">({reviewCount})</span>
      ) : null}
    </div>
  );
}
