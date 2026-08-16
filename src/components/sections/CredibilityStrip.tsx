import { ShieldCheck, Sparkles, Handshake, Award } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { StatCard } from '@/components/shared/StatCard';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { siteCopy } from '@/data/site-copy';

const icons = [ShieldCheck, Sparkles, Handshake, Award];

/** §8.3: qualitative commitment labels from the catalogue - no invented counts/numbers. */
export function CredibilityStrip() {
  return (
    <Section background="soft">
      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {siteCopy.commitments.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <ScrollReveal key={item.title}>
              <StatCard icon={<Icon className="size-6" />} label={item.title} description={item.description} />
            </ScrollReveal>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
