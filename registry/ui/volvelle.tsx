'use client';

import { useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { useDismiss } from '@/registry/lib/use-dismiss';
import { useHoverCapable } from '@/registry/lib/use-hover-capable';
import type { Icon } from '@/registry/ui/volvelle/icons';
import { styles } from '@/registry/ui/volvelle/styles';
import { Wheel } from '@/registry/ui/volvelle/wheel';

export { ICONS as volvelleIcons } from '@/registry/ui/volvelle/icons';

export const volvelleMessages = {
  trigger: '{name}. Open the wheel',
  question: 'Where to?',
  space: 'Space',
  menu: 'Choose a destination',
  instructions:
    'Left and right select items. Down and up browse actions. Enter chooses. Escape cancels.',
};

export type VolvelleAction = {
  name: string;
  value: string;
  note: string;
};

export type VolvelleItem = {
  id: string;
  name: string;
  key: string;
  icon: Icon;
  value: string;
  note: string;
  actions: readonly VolvelleAction[];
};

export type VolvelleProps = {
  items: readonly VolvelleItem[];
  value?: string;
  defaultValue?: string;
  onChoose?: (item: VolvelleItem, action: VolvelleAction | null) => void;
  labels?: Partial<typeof volvelleMessages>;
  className?: string;
};

export function Volvelle({
  items,
  value,
  defaultValue,
  onChoose,
  labels,
  className,
}: VolvelleProps) {
  const host = useRef<HTMLDivElement>(null);
  const wheel = useRef<Wheel | null>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === (value ?? selected)),
  );
  const t = useMessages('volvelle', volvelleMessages, labels);
  const reduced = useReducedMotion();
  const hover = useHoverCapable();
  useDismiss(open, () => wheel.current?.hide(null), host, { focusOutside: true });

  const settings = {
    items,
    t,
    value: index,
    controlled: value !== undefined,
    reduced: !!reduced,
    hover,
  };
  const latest = useRef({ settings, onChoose });
  useLayoutEffect(() => {
    latest.current = { settings, onChoose };
    if (items.length) wheel.current?.update(settings);
  });

  const empty = !items.length;
  useLayoutEffect(() => {
    if (!host.current || empty) return;
    const instance = new Wheel(host.current, {
      ...latest.current.settings,
      onOpen: setOpen,
      onChoose(item, action) {
        if (!latest.current.settings.controlled) setSelected(item.id);
        latest.current.onChoose?.(item, action);
      },
    });
    wheel.current = instance;
    return () => {
      instance.destroy();
      wheel.current = null;
      setOpen(false);
    };
  }, [empty]);

  if (empty) return null;
  return (
    <>
      <style>{styles}</style>
      <div ref={host} className={cn('volvelle', className)} />
    </>
  );
}
