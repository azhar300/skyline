import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import logoSrc from '@/assets/logo-header.png';

interface LogoProps {
  className?: string;
}

/** Real client-provided logo (replaces the earlier text-wordmark placeholder). */
export function Logo({ className }: LogoProps) {
  return (
    <Link to="/" className={cn('flex items-center', className)}>
      <img src={logoSrc} alt="Skyline Global Industries" className="h-12 w-auto" />
    </Link>
  );
}
