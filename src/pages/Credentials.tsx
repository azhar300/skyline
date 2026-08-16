import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { CertificateCard } from '@/components/shared/CertificateCard';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { credentials } from '@/data/credentials';

/**
 * §3.8 / DESIGN.md §18.1: only fully issued, finalized documents populate
 * this page. Two documents confirmed for launch: SECP Certificate of
 * Incorporation and FBR Taxpayer Registration Certificate (client-supplied,
 * client-confirmed to add — see src/data/credentials.ts for why the FBR
 * document's address field is redacted rather than shown as-is).
 */
export default function Credentials() {
  return (
    <>
      <SEO
        title="Credentials"
        description="Skyline Global Industries' verified legal registration documents, including its SECP Certificate of Incorporation and FBR Taxpayer Registration Certificate."
        path="/credentials"
      />
      <PageHero
        eyebrow="Credentials"
        title="Verified & Registered"
        supportingText="Legal registration documents for Skyline Global Industries (SMC-Private) Limited."
        breadcrumbs={[{ name: 'Credentials', path: '/credentials' }]}
      />

      <Section background="white">
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c) => (
            <ScrollReveal key={c.id}>
              <CertificateCard credential={c} />
            </ScrollReveal>
          ))}
        </StaggerGroup>

        <p className="mt-10 max-w-[65ch] text-body-sm text-text-muted">
          These documents confirm Skyline Global Industries (SMC-Private) Limited is a legally
          registered company in Pakistan. They are legal registration records, not a quality or
          manufacturing-standard certification - see our{' '}
          <a href="/quality" className="text-blue hover:text-cyan hover:underline">
            Quality &amp; Commitment
          </a>{' '}
          page for our approach to production quality.
        </p>
      </Section>
    </>
  );
}
