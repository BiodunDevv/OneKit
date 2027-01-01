'use client';

import { useLayoutEffect } from 'react';
import { themeKey } from '@/components/portfolios/casebook/theme-script';

export function KeepTheme() {
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(themeKey);
      const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', dark);
    } catch {}
  }, []);
  return null;
}
