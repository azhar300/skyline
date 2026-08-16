import { Button } from '@/components/primitives/Button';
import { Section } from '@/components/layout/Section';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

interface FinalCTAProps {
  title?: string;
  supportingText?: string;
}

/** §3.1.10: full-width navy/cyan band, restated value prop, primary CTA. */
export function FinalCTA({
  title = 'Ready to Source With Skyline?',
  supportingText = 'Tell us what you need and our team will follow up with next steps.',
}: FinalCTAProps) {
  return (
    <Section background="navy" className="text-center">
      <ScrollReveal>
        <h2 className="text-h2 text-white">{title}</h2>
        <p className="mx-auto mt-4 max-w-[55ch] text-body-lg text-text-on-navy-muted">{supportingText}</p>
        <Button href="/contact" variant="primary" size="hero" withArrow className="mt-8">
          Request a Quote
        </Button>
      </ScrollReveal>
    </Section>
  );
}
