import { Button } from '@/components/primitives/Button';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { siteCopy } from '@/data/site-copy';

/** §3.1.7: certifications/standards teaser, CTA into /quality. */
export function QualityTeaser() {
  const pillar = siteCopy.aboutPillars.find((p) => p.title.includes('Quality Control'));

  return (
    <Section background="white">
      <ScrollReveal>
        <Eyebrow>Quality &amp; Commitment</Eyebrow>
        <h2 className="mt-2 text-h2 text-text-dark">{pillar?.title ?? 'Quality Control'}</h2>
        <p className="mt-4 max-w-[60ch] text-body-lg text-text-muted">{pillar?.description}</p>
        <Button href="/quality" variant="secondary" withArrow className="mt-6">
          Our Quality Standards
        </Button>
      </ScrollReveal>
    </Section>
  );
}
