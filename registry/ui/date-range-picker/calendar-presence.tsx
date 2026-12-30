'use client';

import { useIsPresent } from 'motion/react';
import type { ReactNode } from 'react';

export function CalendarPresence({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  return <div inert={!present}>{children}</div>;
}
