import { Button } from '@/components/primitives/Button';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { siteCopy } from '@/data/site-copy';

/**
 * §3.1.6: process highlights, only steps confirmed by catalogue - no
 * invented capacity figures or equipment specifics (§3.6).
 */
export function ManufacturingTeaser() {
  const pillar = siteCopy.aboutPillars.find((p) => p.title.includes('Modern Machinery'));

  return (
    <Section background="navy">
      <Eyebrow onDark>Manufacturing</Eyebrow>
      <div className="mt-2 grid grid-cols-1 items-end gap-8 lg:grid-cols-[2fr_1fr]">
        <ScrollReveal>
          <h2 className="text-h2 text-white">Precision Production</h2>
          {pillar && <p className="mt-4 max-w-[55ch] text-body-lg text-text-on-navy-muted">{pillar.description}</p>}
        </ScrollReveal>
        <ScrollReveal index={1} className="lg:justify-self-end">
          <Button href="/manufacturing" variant="on-dark" withArrow>
            See Manufacturing
          </Button>
        </ScrollReveal>
      </div>
    </Section>
  );
}
