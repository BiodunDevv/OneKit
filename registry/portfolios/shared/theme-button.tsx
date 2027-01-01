'use client';

import { ThemeToggle } from '@/registry/ui/theme-toggle';
import { themeKey } from './theme-script';

export function ThemeButton() {
  return (
    <ThemeToggle
      className="size-9 border-transparent bg-transparent hover:bg-muted"
      onDarkChange={(next) => {
        try {
          localStorage.setItem(themeKey, next ? 'dark' : 'light');
        } catch {}
      }}
    />
  );
}
