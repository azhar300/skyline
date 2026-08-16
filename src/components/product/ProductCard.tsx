import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import type { Product } from '@/data/products';
import { getCategoryMeta } from '@/data/products';
import { Badge } from '@/components/primitives/Badge';
import { Chip } from '@/components/primitives/Chip';
import { IconButton } from '@/components/primitives/IconButton';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

/**
 * §8.2 product card + §17 image corner marks. Reads only from `Product`
 * records - never hardcodes product content, per ARCHITECTURE.md §4.
 */
export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryMeta(product.category);
  const detailPath = `/products/${product.category}/${product.slug}`;

  return (
    <div
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-md border border-border bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-150 ease-in-out',
        'hover:-translate-y-0.5 hover:border-cyan/40 hover:shadow-md',
      )}
    >
      <Link to={detailPath} className="relative block aspect-[4/5] overflow-hidden bg-bg-soft">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-primary-navy opacity-0 transition-opacity duration-[400ms] group-hover:opacity-[0.08]" />

        {category && (
          <div className="absolute left-3 top-3">
            <Badge variant="category">{category.label}</Badge>
          </div>
        )}

        <div className="absolute right-3 top-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          <IconButton
            icon={<Eye className="size-4" />}
            label={`Quick view ${product.name}`}
            className="bg-white/90 hover:bg-white"
          />
        </div>

        {/* §17: L-shaped corner marks, image hover only */}
        {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map((corner) => (
          <span
            key={corner}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute size-4 border-cyan opacity-0 transition-opacity duration-150 group-hover:opacity-60',
              corner === 'top-left' && 'left-2 top-2 border-l-2 border-t-2',
              corner === 'top-right' && 'right-2 top-2 border-r-2 border-t-2',
              corner === 'bottom-left' && 'bottom-2 left-2 border-b-2 border-l-2',
              corner === 'bottom-right' && 'bottom-2 right-2 border-b-2 border-r-2',
            )}
          />
        ))}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {category && <p className="text-eyebrow uppercase text-cyan">{category.label}</p>}
        <h3 className="mt-1 text-h4 text-text-dark">
          <Link to={detailPath} className="hover:text-cyan">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 font-mono text-mono text-text-muted">{product.productCode}</p>
        <p className="mt-2 line-clamp-1 text-body-sm text-text-muted">{product.shortDescription}</p>

        <div className="mt-4 flex items-center justify-between gap-2 pt-2">
          {product.moq ? (
            <Chip interactive={false}>MOQ: {product.moq}</Chip>
          ) : (
            <span />
          )}
          <Link
            to={detailPath}
            className="whitespace-nowrap text-button text-blue transition-colors duration-150 hover:text-cyan hover:underline"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
