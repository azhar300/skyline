import { Link } from 'react-router-dom';
import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { Card } from '@/components/primitives/Card';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';
import { siteCopy } from '@/data/site-copy';

const learnMoreCards = [
  { title: 'Manufacturing', path: '/manufacturing', description: 'How our production process works.' },
  { title: 'Quality & Commitment', path: '/quality', description: 'Our approach to quality control.' },
  { title: 'Credentials', path: '/credentials', description: 'Verified company registration.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Skyline Global Industries, a Sialkot, Pakistan-based manufacturer and exporter of premium gloves for global brands, wholesalers, and distributors."
        path="/about"
      />
      <PageHero
        eyebrow="About Us"
        title="Manufacturing Premium Gloves for Global Brands"
        supportingText={siteCopy.tagline}
        breadcrumbs={[{ name: 'About', path: '/about' }]}
      />

      <Section background="white" narrow>
        <p className="text-body-lg text-text-dark">
          Skyline Global Industries is a manufacturer and exporter of premium gloves based in Sialkot,
          Punjab, Pakistan, serving global brands, wholesalers, and distributors with OEM and
          private-label production.
        </p>
      </Section>

      <Section background="soft">
        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteCopy.aboutPillars.map((pillar) => (
            <ScrollReveal key={pillar.title}>
              <Card>
                <h3 className="text-h4 text-text-dark">{pillar.title}</h3>
                <p className="mt-2 text-body text-text-muted">{pillar.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </StaggerGroup>
      </Section>

      <Section background="white">
        <h2 className="text-h2 text-text-dark">Learn More</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {learnMoreCards.map((c) => (
            <Link key={c.path} to={c.path}>
              <Card hoverable className="h-full">
                <h3 className="text-h4 text-text-dark">{c.title}</h3>
                <p className="mt-2 text-body-sm text-text-muted">{c.description}</p>
                <span className="mt-4 inline-block text-button text-blue">Learn more &rarr;</span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
