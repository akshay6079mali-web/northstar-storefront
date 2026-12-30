import { clsx, type ClassValue } from 'clsx';
import { convertFromUsd, formatCurrency, type Currency } from '@/lib/region';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Base-currency (USD) formatter; pass a currency to convert at display time. */
export function formatPrice(value: number, currency: Currency = 'USD'): string {
  return formatCurrency(convertFromUsd(value, currency), currency);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return count === 1 ? singular : plural;
}
