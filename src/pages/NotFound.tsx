import { SEO } from '@/components/shared/SEO';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/primitives/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." path="/404" noIndex />
      <Section background="white" className="text-center">
        <p className="text-eyebrow uppercase text-cyan">404</p>
        <h1 className="mt-2 text-h1 text-text-dark">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-[45ch] text-body text-text-muted">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button href="/" variant="primary" className="mt-8">
          Back to Home
        </Button>
      </Section>
    </>
  );
}
