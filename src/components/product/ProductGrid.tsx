import type { Product } from '@/data/products';
import { ProductCard } from './ProductCard';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';

interface ProductGridProps {
  products: Product[];
  emptyState?: React.ReactNode;
}

/** DESIGN.md §4: 1 -> 2 -> 3 -> 4 columns, sm -> md -> lg -> xl. */
export function ProductGrid({ products, emptyState }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-border py-16 text-center text-body text-text-muted">
        {emptyState ?? 'No products in this category yet.'}
      </div>
    );
  }

  return (
    <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ScrollReveal key={product.id}>
          <ProductCard product={product} />
        </ScrollReveal>
      ))}
    </StaggerGroup>
  );
}
