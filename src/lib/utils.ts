import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge className strings/conditionals, resolving Tailwind class conflicts
 * (e.g. cn('p-4', condition && 'p-6') keeps only 'p-6'). Used by every
 * component that accepts a `className` override prop.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
