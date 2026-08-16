import { Navigate, useParams } from 'react-router-dom';
import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { CategoryFilter } from '@/components/product/CategoryFilter';
import { ProductGrid } from '@/components/product/ProductGrid';
import { categoryMeta, products, type ProductCategory } from '@/data/products';

/**
 * §5.2: /products (no filter) and /products/:category (pre-filtered) share
 * this component. An invalid category redirects to /products with all
 * filters cleared - it's a filter state, not a resource, so this is not a
 * 404.
 */
export default function Products() {
  const { category } = useParams<{ category?: string }>();

  if (category) {
    const isValidCategory = categoryMeta.some((c) => c.category === category);
    if (!isValidCategory) {
      return <Navigate to="/products" replace />;
    }
  }

  const activeCategory = category as ProductCategory | undefined;
  const meta = activeCategory ? categoryMeta.find((c) => c.category === activeCategory) : undefined;
  const filtered = activeCategory ? products.filter((p) => p.category === activeCategory) : products;

  return (
    <>
      <SEO
        title={meta ? meta.label : 'Products'}
        description={
          meta
            ? `Browse ${meta.label} manufactured by Skyline Global Industries for OEM, private-label, and wholesale supply.`
            : 'Browse the full Skyline Global Industries glove catalogue - motorbike, rugby, golf, fitness, cycling, and tactical gloves.'
        }
        path={category ? `/products/${category}` : '/products'}
      />
      <PageHero
        eyebrow="Products"
        title={meta ? meta.label : 'All Products'}
        breadcrumbs={meta ? [{ name: 'Products', path: '/products' }, { name: meta.label, path: `/products/${meta.category}` }] : [{ name: 'Products', path: '/products' }]}
      />

      <CategoryFilter active={activeCategory} />

      <Section background="white">
        <p className="mb-6 text-body-sm text-text-muted">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
        </p>
        <ProductGrid
          products={filtered}
          emptyState={
            meta
              ? `${meta.label} product listings are being finalized - check back soon, or contact us for current availability.`
              : 'The product catalogue is being finalized - contact us for current availability.'
          }
        />
      </Section>
    </>
  );
}
