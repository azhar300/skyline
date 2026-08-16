import type { Product } from '@/data/products';
import { products as allProducts } from '@/data/products';
import { ProductGrid } from './ProductGrid';

interface RelatedProductsProps {
  product: Product;
  max?: number;
}

export function RelatedProducts({ product, max = 4 }: RelatedProductsProps) {
  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, max);

  if (related.length === 0) return null;

  return (
    <div>
      <h2 className="text-h2 text-text-dark">Related Products</h2>
      <div className="mt-6">
        <ProductGrid products={related} />
      </div>
    </div>
  );
}
