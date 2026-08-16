import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Container } from './Container';
import { Logo } from '@/components/shared/Logo';
import { InstagramIcon, FacebookIcon, TikTokIcon } from '@/components/shared/SocialIcons';
import { CutLineDivider } from '@/components/motion/CutLineDivider';
import { categoryMeta } from '@/data/products';

// Catalogue-sourced (page 1/2 of the client's catalogue PDF), not invented.
const TAGLINE = 'Manufacturers & exporters of premium quality gloves.';
const PHONE = '+92 342 7189884';
const EMAIL = 'skylineglobalindustries@gmail.com';
const LOCATION = 'Sialkot, Punjab, Pakistan';
// Client-confirmed: PHONE doubles as the WhatsApp contact channel. A full
// street address beyond city/region/country is still unconfirmed
// (ARCHITECTURE.md §11).
const WHATSAPP_HREF = `https://wa.me/${PHONE.replace(/[^\d]/g, '')}`;

// Client-confirmed social accounts (provided directly, not catalogue-sourced).
const socialLinks = [
  { label: 'Instagram', url: 'https://www.instagram.com/skylineglobalindustries', Icon: InstagramIcon },
  { label: 'Facebook', url: 'https://www.facebook.com/share/1JWWj4JrJC/', Icon: FacebookIcon },
  { label: 'TikTok', url: 'https://www.tiktok.com/@skylineglobalindustries', Icon: TikTokIcon },
];

const resourceLinks = [
  { label: 'OEM & Private Label', path: '/oem-private-label' },
  { label: 'Quality & Commitment', path: '/quality' },
  { label: 'Credentials', path: '/credentials' },
  { label: 'Gallery', path: '/gallery' },
];

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-border-dark py-4 md:border-none md:py-0" open>
      <summary className="cursor-pointer list-none text-body-sm font-semibold uppercase tracking-wide text-white marker:content-none md:cursor-default md:pointer-events-none">
        {title}
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

/** §9.2: 4-column grid desktop, stacked accordion mobile. */
export function Footer() {
  return (
    <footer className="bg-primary-navy text-text-on-navy-muted">
      <Container className="py-16 md:py-24">
        <div className="mb-12">
          <Logo />
          <p className="mt-4 max-w-[40ch] text-body-sm">{TAGLINE}</p>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-4 md:gap-8">
          <FooterColumn title="Products">
            <ul className="space-y-2">
              {categoryMeta.map((c) => (
                <li key={c.category}>
                  <a href={`/products/${c.category}`} className="text-body-sm hover:text-white">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Resources">
            <ul className="space-y-2">
              {resourceLinks.map((r) => (
                <li key={r.path}>
                  <a href={r.path} className="text-body-sm hover:text-white">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Company">
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-body-sm hover:text-white">About</a>
              </li>
              <li>
                <a href="/manufacturing" className="text-body-sm hover:text-white">Manufacturing</a>
              </li>
              <li>
                <a href="/contact" className="text-body-sm hover:text-white">Contact</a>
              </li>
            </ul>
          </FooterColumn>

          <FooterColumn title="Contact">
            <ul className="space-y-3 text-body-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                <span>{LOCATION}</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="size-4 shrink-0 text-teal" aria-hidden="true" />
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp: {PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-teal" aria-hidden="true" />
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="hover:text-white">{PHONE}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-teal" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white break-all">{EMAIL}</a>
              </li>
            </ul>
          </FooterColumn>
        </div>

        <CutLineDivider onDark gold className="my-8" />

        <div className="flex flex-col items-start justify-between gap-6 text-body-sm md:flex-row md:items-center">
          <div>
            <p>&copy; {new Date().getFullYear()} Skyline Global Industries. All rights reserved.</p>
            <p>Manufactured &amp; Exported from Sialkot, Pakistan</p>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, url, Icon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border border-border-dark text-text-on-navy-muted transition-colors duration-150 hover:border-cyan hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
