import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/primitives/Badge';

interface CredentialBadgeProps {
  label: string;
}

/** Compact trust signal (e.g. in CredentialsStrip) linking through to the full Credentials page. */
export function CredentialBadge({ label }: CredentialBadgeProps) {
  return (
    <Link to="/credentials" className="inline-block">
      <Badge variant="credential" icon={<ShieldCheck className="size-4 text-gold" aria-hidden="true" />}>
        {label}
      </Badge>
    </Link>
  );
}
