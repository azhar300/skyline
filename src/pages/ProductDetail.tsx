import { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Badge } from '@/components/primitives/Badge';
import { Button } from '@/components/primitives/Button';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductSpecTable } from '@/components/product/ProductSpecTable';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import { products, getCategoryMeta } from '@/data/products';
import { setProductSchema, clearProductSchema } from '@/lib/seo';

// Catalogue-sourced number, confirmed as the WhatsApp contact channel.
const WHATSAPP_NUMBER = '+92 342 7189884';

/** §5.2: resolved via products.find - genuinely missing product is a real 404, not a redirect. */
export default function ProductDetail() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const product = products.find((p) => p.category === category && p.slug === slug);

  useEffect(() => {
    if (product) {
      setProductSchema({
        name: product.name,
        image: product.image,
        description: product.shortDescription,
        category: product.category,
      });
    }
    return () => clearProductSchema();
  }, [product]);

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const categoryLabel = getCategoryMeta(product.category)?.label ?? product.category;

  return (
    <>
      <SEO
        title={`${product.name} (${product.productCode})`}
        description={product.shortDescription}
        path={`/products/${product.category}/${product.slug}`}
        ogImage={product.image}
        ogType="product"
      />

      <Section background="white">
        <Breadcrumbs
          items={[
            { name: 'Products', path: '/products' },
            { name: categoryLabel, path: `/products/${product.category}` },
            { name: product.name, path: `/products/${product.category}/${product.slug}` },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery product={product} />

          <div>
            <Badge variant="category">{categoryLabel}</Badge>
            <h1 className="mt-3 text-h1 text-text-dark">{product.name}</h1>
            <p className="mt-1 font-mono text-mono text-text-muted">{product.productCode}</p>
            <p className="mt-4 text-body-lg text-text-muted">{product.shortDescription}</p>

            <div className="mt-6">
              <ProductSpecTable product={product} />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`/contact?product=${product.category}`} variant="primary" size="hero" withArrow>
                Request Quote for This Product
              </Button>
              <Button
                href={`https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
                  `Hi, I'm interested in ${product.name} (${product.productCode}).`,
                )}`}
                variant="secondary"
                size="hero"
                icon={<MessageCircle className="size-[18px]" aria-hidden="true" />}
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {product.description && (
        <Section background="soft" narrow>
          <p className="text-body text-text-dark">{product.description}</p>
        </Section>
      )}

      <Section background="white">
        <Container>
          <RelatedProducts product={product} />
        </Container>
      </Section>
    </>
  );
}
