import {
  type MouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { Glide } from './glide';
import { themeKey } from './theme-script';

const readPath = () => location.pathname.replace(/(.)\/$/, '$1');

function savedTheme() {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved) return saved === 'dark';
  } catch {}
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

export interface PageRouterProps {
  title: (path: string) => string;
  children: (path: string) => ReactNode;
}

export function PageRouter({ title, children }: PageRouterProps) {
  const [path, setPath] = useState(readPath);
  const moved = useRef(false);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', savedTheme());
    document.documentElement.classList.add('scroll-smooth', 'motion-reduce:scroll-auto');
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs after each page change.
  useEffect(() => {
    document.title = title(path);
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (!moved.current) {
      if (target) target.scrollIntoView();
      return;
    }
    moved.current = false;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [path]);

  useEffect(() => {
    const back = () => flushSync(() => setPath(readPath()));
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);

  function follow(event: MouseEvent<HTMLDivElement>) {
    const link = (event.target as Element).closest('a');
    if (!link || link.target || link.origin !== location.origin) return;
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.pathname === location.pathname && link.hash) return;
    event.preventDefault();
    if (link.href === location.href) return scrollTo({ top: 0, behavior: 'instant' });
    history.pushState(null, '', link.href);
    moved.current = readPath() !== path;
    if (moved.current) setPath(readPath());
    else scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: pressing Enter on a link is also a click
    // biome-ignore lint/a11y/noStaticElementInteractions: it only follows links inside it
    <div onClick={follow}>
      <Glide />
      {children(path)}
    </div>
  );
}
