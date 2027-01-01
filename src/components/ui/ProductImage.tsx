import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { assetUrl } from '@/lib/images';
import { cn } from '@/lib/utils';

interface ProductImageProps {
  src?: string | null;
  alt?: string;
  /** Shown in the neutral fallback when the source is missing or fails to load. */
  name: string;
  width?: number;
  height?: number;
  /** Load immediately for above-the-fold imagery such as the home hero. */
  priority?: boolean;
  /** Set false for tiny thumbnails where a text label would not fit. */
  showLabel?: boolean;
  className?: string;
}

/**
 * Image wrapper for product artwork.
 *
 * Visibility is never gated on `onLoad`: cached images can finish loading
 * before React attaches the handler, which leaves `opacity-0` images
 * permanently invisible. Images load eagerly so a lazy-load intersection that
 * never fires (hidden/background tabs) cannot leave a blank tile, and a failed
 * request is retried with a cache-busting URL once before showing the neutral
 * fallback. The wrapper also keeps a fixed aspect ratio.
 */
export function ProductImage({
  src,
  alt = '',
  name,
  width = 800,
  height = 800,
  priority = false,
  showLabel = true,
  className,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const baseSrc = src ? assetUrl(src) : src;

  useEffect(() => {
    setFailedSrc(null);
    setRetryCount(0);
  }, [baseSrc]);

  const resolvedSrc =
    baseSrc && retryCount > 0
      ? `${baseSrc}${baseSrc.includes('?') ? '&' : '?'}retry=${retryCount}`
      : baseSrc;

  if (!resolvedSrc || failedSrc === baseSrc) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          'flex h-full w-full items-center justify-center overflow-hidden bg-stone-100 p-2 text-center',
          className,
        )}
      >
        {showLabel ? (
          <span className="flex max-w-full flex-col items-center gap-1.5">
            <ImageOff className="h-4 w-4 shrink-0 text-muted/60" aria-hidden="true" />
            <span className="line-clamp-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted/80">
              {name}
            </span>
          </span>
        ) : (
          <ImageOff className="h-4 w-4 text-muted/60" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => {
        if (retryCount < 1) {
          setRetryCount((count) => count + 1);
        } else {
          setFailedSrc(baseSrc ?? null);
        }
      }}
      onLoad={() => setFailedSrc(null)}
      className={cn('object-cover object-center', className)}
    />
  );
}
