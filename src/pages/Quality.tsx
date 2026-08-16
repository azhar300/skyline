import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/primitives/Button';
import { siteCopy } from '@/data/site-copy';

/**
 * §3.7: standards/testing approach narrative. Quality = narrative,
 * Credentials = the formal badge/certificate list - this page must not
 * duplicate the Credentials page content or reframe the SECP Certificate
 * of Incorporation as a quality mark (DESIGN.md §18.6).
 */
export default function Quality() {
  const qualityPillar = siteCopy.aboutPillars.find((p) => p.title.includes('Quality Control'));
  const commitment = siteCopy.commitments.find((c) => c.title === 'Quality');

  return (
    <>
      <SEO
        title="Quality & Commitment"
        description="Skyline Global Industries builds quality control into every stage of glove production, from materials to final inspection."
        path="/quality"
      />
      <PageHero
        eyebrow="Quality & Commitment"
        title={qualityPillar?.title ?? 'Quality Control'}
        breadcrumbs={[{ name: 'Quality', path: '/quality' }]}
      />

      <Section background="white" narrow>
        {qualityPillar && <p className="text-body-lg text-text-dark">{qualityPillar.description}</p>}
        {commitment && <p className="mt-4 text-body text-text-muted">{commitment.description}</p>}
      </Section>

      <Section background="soft" className="text-center">
        <p className="text-body text-text-muted">
          Looking for our formal registration documents?
        </p>
        <Button href="/credentials" variant="secondary" withArrow className="mt-4">
          View Credentials
        </Button>
      </Section>
    </>
  );
}
