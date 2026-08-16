import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Button } from '@/components/primitives/Button';
import { CredentialBadge } from '@/components/shared/CredentialBadge';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { credentials } from '@/data/credentials';

/** §3.1.9: certification badges/logos, CTA into /credentials. */
export function CredentialsStrip() {
  return (
    <Section background="white">
      <ScrollReveal>
        <Eyebrow>Credentials</Eyebrow>
        <h2 className="mt-2 text-h2 text-text-dark">Verified &amp; Registered</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {credentials.map((c) => (
            <CredentialBadge key={c.id} label={c.title} />
          ))}
          <Button href="/credentials" variant="ghost">
            View All Credentials &rarr;
          </Button>
        </div>
      </ScrollReveal>
    </Section>
  );
}
