import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  /** Omit entirely rather than inventing a number - §8.3: "No invented numbers." */
  value?: string;
  description?: string;
}

/** §8.3: flat, no shadow, 1px border, radius-sm. Used in Credibility strip / Credentials. */
export function StatCard({ icon, label, value, description }: StatCardProps) {
  return (
    <div className="rounded-sm border border-border bg-white p-6">
      <div className="text-cyan" aria-hidden="true">
        {icon}
      </div>
      <p className="mt-3 text-eyebrow uppercase text-text-muted">{label}</p>
      {value && <p className="mt-1 text-h3 text-text-dark">{value}</p>}
      {description && <p className="mt-1 text-body-sm text-text-muted">{description}</p>}
    </div>
  );
}
