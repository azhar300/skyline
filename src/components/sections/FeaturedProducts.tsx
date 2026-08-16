import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Button } from '@/components/primitives/Button';
import { products } from '@/data/products';

/**
 * §3.1.8: curated grid of featured:true products, 4-8 items. Renders
 * nothing until real product records exist - an empty "no products" block
 * on the homepage would look broken, so this section opts out entirely
 * rather than showing a placeholder state here (contrast with the
 * Products/category pages, which do show an explicit empty state since the
 * visitor arrived there intentionally looking for products).
 */
export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  if (featured.length === 0) return null;

  return (
    <Section background="soft">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Featured</Eyebrow>
          <h2 className="mt-2 text-h2 text-text-dark">Featured Products</h2>
        </div>
        <Button href="/products" variant="ghost">
          View All &rarr;
        </Button>
      </div>
      <div className="mt-8">
        <ProductGrid products={featured} />
      </div>
    </Section>
  );
}
