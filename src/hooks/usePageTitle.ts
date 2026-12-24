import { useEffect } from 'react';

export function usePageTitle(title?: string): void {
  useEffect(() => {
    const base = 'Northstar';
    document.title = title ? `${title} — ${base}` : `${base} — Considered goods`;
    return () => {
      document.title = `${base} — Considered goods`;
    };
  }, [title]);
}
