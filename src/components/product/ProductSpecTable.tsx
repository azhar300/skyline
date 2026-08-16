import type { Product } from '@/data/products';

interface ProductSpecTableProps {
  product: Product;
}

interface Row {
  label: string;
  value: string;
}

/**
 * ARCHITECTURE.md §5.1: every optional field renders conditionally - a
 * missing field simply omits that row, never falls back to "Various" or
 * "N/A". §6: two-column table desktop, stacked label/value rows mobile.
 */
export function ProductSpecTable({ product }: ProductSpecTableProps) {
  const rows: Row[] = [];
  if (product.materials?.length) rows.push({ label: 'Materials', value: product.materials.join(', ') });
  if (product.sizes?.length) rows.push({ label: 'Sizes', value: product.sizes.join(', ') });
  if (product.colors?.length) rows.push({ label: 'Colors', value: product.colors.join(', ') });
  if (product.applications?.length) rows.push({ label: 'Applications', value: product.applications.join(', ') });
  if (product.moq) rows.push({ label: 'MOQ', value: product.moq });

  if (rows.length === 0) {
    return null;
  }

  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-1 py-3 md:grid-cols-[160px_1fr] md:gap-4">
          <dt className="text-body-sm font-semibold text-text-dark">{row.label}</dt>
          <dd className="font-mono text-mono text-text-muted">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
