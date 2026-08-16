import { useState } from 'react';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  product: Product;
}

/** §3.4: main + thumbnails, only if multiple images exist per product. */
export function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.images?.length ? product.images : [product.image];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="aspect-[4/5] overflow-hidden rounded-md bg-bg-soft">
        <img
          src={images[activeIndex]}
          alt={product.name}
          className="size-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show image ${i + 1} of ${product.name}`}
              aria-current={activeIndex === i}
              className={cn(
                'size-16 overflow-hidden rounded-sm border-2 transition-colors duration-150',
                activeIndex === i ? 'border-cyan' : 'border-border hover:border-cyan/40',
              )}
            >
              <img src={img} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
