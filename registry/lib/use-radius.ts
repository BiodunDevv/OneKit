import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const radiusProbe =
  'pointer-events-none invisible absolute top-0 left-0 size-[var(--radius-3xl,1.5rem)]';

export function useRadius<T extends HTMLElement>(usual = 24) {
  const probe = useRef<T>(null);
  const [radius, setRadius] = useState(usual);
  useBeforePaint(() => {
    const node = probe.current;
    if (!node) return;
    const read = () => setRadius(node.offsetWidth);
    read();
    const watch = new ResizeObserver(read);
    watch.observe(node);
    return () => watch.disconnect();
  }, []);
  return [probe, radius] as const;
}
