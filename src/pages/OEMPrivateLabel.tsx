import { Check } from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { siteCopy } from '@/data/site-copy';

/**
 * §3.5 / Journey A: the primary conversion path for the highest-value
 * segment (international brand sourcing managers) - must stand fully on
 * its own, not read as a thin sub-section. Process stages below are
 * deliberately generic (design/sample/production/QC/ship) rather than
 * claiming specific timelines or capacity the catalogue doesn't confirm.
 */
export default function OEMPrivateLabel() {
  return (
    <>
      <SEO
        title="OEM & Private Label Manufacturing"
        description="Skyline Global Industries offers OEM and private-label glove manufacturing - custom design, logo printing, branding, and packaging with low minimum order quantities."
        path="/oem-private-label"
      />
      <PageHero
        eyebrow="OEM & Private Label"
        title="Built Around Your Brand"
        supportingText={siteCopy.oemFooterLine}
        breadcrumbs={[{ name: 'OEM & Private Label', path: '/oem-private-label' }]}
      />

      <Section background="white" narrow>
        <p className="text-body-lg text-text-dark">
          For brands, wholesalers, and distributors, OEM and private-label manufacturing means the
          gloves are produced to your specifications and shipped under your own brand - not ours.
        </p>
      </Section>

      <Section background="soft">
        <h2 className="text-h2 text-text-dark">Capabilities</h2>
        <StaggerGroup className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {siteCopy.oemCapabilities.map((cap) => (
            <ScrollReveal key={cap}>
              <Card className="flex items-center gap-3 p-4">
                <Check className="size-5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="text-body text-text-dark">{cap}</span>
              </Card>
            </ScrollReveal>
          ))}
        </StaggerGroup>
      </Section>

      <Section background="white" className="text-center">
        <ScrollReveal>
          <h2 className="text-h2 text-text-dark">{siteCopy.oemFooterLine}</h2>
          <Button href="/contact?product=oem-private-label" variant="primary" size="hero" withArrow className="mt-8">
            Request a Quote
          </Button>
        </ScrollReveal>
      </Section>
    </>
  );
}
