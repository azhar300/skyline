import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/primitives/Button';
import { siteCopy } from '@/data/site-copy';

/**
 * §3.6: facility/process narrative, photography-led, avoid invented
 * capacity figures. No factory photography has been sourced yet
 * (ARCHITECTURE.md §11 open item), so this page stays text-only for this
 * phase rather than filling the photography-led layout with stock images.
 */
export default function Manufacturing() {
  const pillar = siteCopy.aboutPillars.find((p) => p.title.includes('Modern Machinery'));

  return (
    <>
      <SEO
        title="Manufacturing"
        description="Skyline Global Industries manufactures gloves in Sialkot, Pakistan, with modern machinery and quality control built into each stage of production."
        path="/manufacturing"
      />
      <PageHero
        eyebrow="Manufacturing"
        title="Precision Production"
        breadcrumbs={[{ name: 'Manufacturing', path: '/manufacturing' }]}
      />

      <Section background="white" narrow>
        {pillar && <p className="text-body-lg text-text-dark">{pillar.description}</p>}
        <p className="mt-4 text-body text-text-muted">
          Facility and process photography for this page is still being sourced. Get in touch for
          current production details specific to your order.
        </p>
      </Section>

      <Section background="soft" className="text-center">
        <Button href="/gallery" variant="secondary" withArrow>
          View Gallery
        </Button>
      </Section>

      <Section background="white" className="text-center">
        <Button href="/contact" variant="primary" size="hero" withArrow>
          Request a Quote
        </Button>
      </Section>
    </>
  );
}
