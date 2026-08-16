import { Link } from 'react-router-dom';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { categoryMeta } from '@/data/products';

/**
 * §3.1.4: grid of category tiles (image + name + count). No product images
 * are wired in yet (ARCHITECTURE.md §11 - photography still needs
 * cropping), so tiles show name + SKU-prefix only for this phase rather
 * than a fabricated image or an invented product count.
 */
export function CategoryTiles() {
  return (
    <Section background="white">
      <Eyebrow>Product Categories</Eyebrow>
      <h2 className="mt-2 text-h2 text-text-dark">Browse by Category</h2>

      <StaggerGroup className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {categoryMeta.map((c) => (
          <ScrollReveal key={c.category}>
            <Link
              to={`/products/${c.category}`}
              className="group flex aspect-[4/3] flex-col justify-end rounded-md border border-border bg-bg-soft p-5 transition-colors duration-150 hover:border-cyan/40"
            >
              <p className="font-mono text-mono text-text-muted">{c.skuPrefix}</p>
              <h3 className="mt-1 text-h4 text-text-dark group-hover:text-cyan">{c.label}</h3>
            </Link>
          </ScrollReveal>
        ))}
      </StaggerGroup>
    </Section>
  );
}
