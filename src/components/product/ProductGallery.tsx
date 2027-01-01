import { useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0] ?? '';
  const hasThumbnails = images.length > 1;

  return (
    <div className={cn('grid gap-3', hasThumbnails && 'sm:grid-cols-[88px_1fr]')}>
      {hasThumbnails && (
        <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-visible">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={cn(
                'shrink-0 overflow-hidden rounded border transition-colors',
                index === activeIndex
                  ? 'border-ink'
                  : 'border-transparent hover:border-line',
              )}
            >
              <ProductImage
                src={image}
                alt=""
                name={productName}
                width={88}
                height={88}
                showLabel={false}
                className="h-16 w-16 sm:h-[88px] sm:w-[88px]"
              />
            </button>
          ))}
        </div>
      )}
      <div className="order-1 aspect-square overflow-hidden rounded-lg bg-stone-100 sm:order-2">
        <ProductImage
          src={activeImage}
          alt={`${productName} — image ${activeIndex + 1}`}
          name={productName}
          priority
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );
}
