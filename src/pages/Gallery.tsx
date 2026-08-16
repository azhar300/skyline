import { useMemo, useState } from 'react';
import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { ImageLightbox } from '@/components/shared/ImageLightbox';
import { Chip } from '@/components/primitives/Chip';
import { products, categoryMeta } from '@/data/products';

/**
 * §3.9: no factory or process photography has been supplied, so this is a
 * product photography gallery drawn from the same verified Cloudinary
 * images used in the product catalogue — not stock imagery, not
 * placeholders. Swap in factory/process shots under their own category
 * the moment the client supplies them; the grid and lightbox here don't
 * need to change, just the `images` source below.
 */
export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images = useMemo(() => {
    const list = activeCategory ? products.filter((p) => p.category === activeCategory) : products;
    return list.map((p) => ({
      src: p.image,
      alt: p.name,
      caption: `${p.name} — ${p.productCode}`,
    }));
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Gallery"
        description="Product photography from Skyline Global Industries' glove catalogue — Sialkot, Pakistan."
        path="/gallery"
      />
      <PageHero
        eyebrow="Gallery"
        title="Gallery"
        supportingText="A closer look at the gloves we manufacture and export. Dedicated factory and process photography is in progress — this gallery will grow to include it."
        breadcrumbs={[{ name: 'Gallery', path: '/gallery' }]}
      />

      <Section background="white">
        <ScrollReveal className="mb-8 flex flex-wrap gap-2">
          <Chip active={activeCategory === null} onClick={() => setActiveCategory(null)}>
            All
          </Chip>
          {categoryMeta.map((c) => (
            <Chip key={c.category} active={activeCategory === c.category} onClick={() => setActiveCategory(c.category)}>
              {c.label}
            </Chip>
          ))}
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group aspect-square overflow-hidden rounded-md border border-border bg-bg-soft"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </StaggerGroup>

        {images.length === 0 && (
          <p className="py-16 text-center text-body text-text-muted">No images in this category yet.</p>
        )}
      </Section>

      <ImageLightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
