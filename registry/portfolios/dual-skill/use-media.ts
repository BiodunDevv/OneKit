'use client';

import { useCallback, useSyncExternalStore } from 'react';

export function useMedia(ask: string) {
  const watch = useCallback(
    (change: () => void) => {
      const query = matchMedia(ask);
      query.addEventListener?.('change', change);
      return () => query.removeEventListener?.('change', change);
    },
    [ask],
  );
  return useSyncExternalStore(
    watch,
    () => matchMedia(ask).matches,
    () => false,
  );
}
