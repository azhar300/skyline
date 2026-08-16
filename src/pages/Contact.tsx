import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { Section } from '@/components/layout/Section';
import { QuoteRequestForm } from '@/components/forms/QuoteRequestForm';

// Catalogue-sourced (page 1) — the same number doubles as the WhatsApp
// contact channel per the client's brief ("Add: Request Quote, WhatsApp,
// Email, Phone"). A separate street address beyond city/region/country is
// still unconfirmed - see ARCHITECTURE.md §11.
const PHONE = '+92 342 7189884';
const EMAIL = 'skylineglobalindustries@gmail.com';
const LOCATION = 'Sialkot, Punjab, Pakistan';
const WHATSAPP_HREF = `https://wa.me/${PHONE.replace(/[^\d]/g, '')}`;

/** §3.10 / Journey C: contact channels visible without scrolling. */
export default function Contact() {
  return (
    <>
      <SEO
        title="Contact / Request a Quote"
        description="Contact Skyline Global Industries or request a quote for OEM, private-label, or wholesale glove manufacturing."
        path="/contact"
      />
      <PageHero eyebrow="Contact" title="Request a Quote" breadcrumbs={[{ name: 'Contact', path: '/contact' }]} />

      <Section background="white">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-h3 text-text-dark">Get in Touch</h2>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="text-body text-text-dark">{LOCATION}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="size-5 shrink-0 text-cyan" aria-hidden="true" />
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body text-text-dark hover:text-cyan"
                >
                  WhatsApp: {PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-body text-text-dark hover:text-cyan">
                  {PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className="break-all text-body text-text-dark hover:text-cyan">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <QuoteRequestForm />
        </div>
      </Section>
    </>
  );
}
