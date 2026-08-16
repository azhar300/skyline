import { Button } from '@/components/primitives/Button';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { siteCopy } from '@/data/site-copy';

/** §3.1.5: 2-column copy + capability highlights, CTA into /oem-private-label. */
export function OEMTeaser() {
  return (
    <Section background="soft">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <Eyebrow>OEM &amp; Private Label</Eyebrow>
          <h2 className="mt-2 text-h2 text-text-dark">Built Around Your Brand</h2>
          <p className="mt-4 max-w-[60ch] text-body-lg text-text-muted">{siteCopy.tagline}</p>
          <Button href="/oem-private-label" variant="secondary" withArrow className="mt-6">
            Explore OEM &amp; Private Label
          </Button>
        </ScrollReveal>

        <ScrollReveal index={1}>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {siteCopy.oemCapabilities.map((cap) => (
              <li
                key={cap}
                className="rounded-sm border border-border bg-white px-4 py-3 text-body-sm text-text-dark"
              >
                {cap}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </Section>
  );
}
