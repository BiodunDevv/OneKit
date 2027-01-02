import { revealTheme } from '@/registry/ui/theme-toggle';
import { themeKey } from '../shared/theme-script';

export function setLights(dark: boolean) {
  if (document.documentElement.classList.contains('dark') === dark) return;
  revealTheme(
    () => {
      document.documentElement.classList.toggle('dark', dark);
      try {
        localStorage.setItem(themeKey, dark ? 'dark' : 'light');
      } catch {}
    },
    'down',
    { x: innerWidth / 2, y: 0 },
  );
}
