'use client';

import { useSyncExternalStore } from 'react';

const ask = '(prefers-reduced-motion: reduce)';

const watch = (change: () => void) => {
  const query = matchMedia(ask);
  query.addEventListener?.('change', change);
  return () => query.removeEventListener?.('change', change);
};

export const useStill = () =>
  useSyncExternalStore(
    watch,
    () => matchMedia(ask).matches,
    () => false,
  );
