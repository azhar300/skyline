import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/primitives/Button';
import { IconButton } from '@/components/primitives/IconButton';
import { MobileNav } from './MobileNav';
import { Container } from './Container';
import { navItems } from '@/lib/nav-items';
import { cn } from '@/lib/utils';

/** §9.1: sticky header, 88px -> 64px on scroll, white -> white/95% + blur(8px). */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileNavOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileNavOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b transition-[height,background-color,box-shadow,backdrop-filter] duration-200 ease-in-out',
          scrolled
            ? 'h-16 border-border bg-white/95 shadow-sm backdrop-blur-md'
            : 'h-[88px] border-transparent bg-white',
        )}
      >
        <Container className="flex h-full items-center justify-between">
          <div className="flex min-w-0 items-center">
            <Logo />
            <span className="ml-3 truncate text-sm font-semibold tracking-tight text-text-dark lg:hidden">
              Skyline Global Industries
            </span>
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'text-body-sm font-medium underline-offset-[6px] transition-colors duration-150',
                        isActive
                          ? 'text-cyan underline decoration-2'
                          : 'text-text-dark hover:text-cyan',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/contact" variant="primary" size="compact" className="hidden sm:inline-flex">
              Request a Quote
            </Button>
            <Button href="/contact" variant="primary" size="compact" className="sm:hidden" aria-label="Request a quote">
              Quote
            </Button>
            <IconButton
              icon={<Menu className="size-6" />}
              label="Open menu"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
            />
          </div>
        </Container>
      </header>

      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    </>
  );
}
