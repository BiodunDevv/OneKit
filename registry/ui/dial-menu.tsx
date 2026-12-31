'use client';

import { useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { useDismiss } from '@/registry/lib/use-dismiss';
import { useHoverCapable } from '@/registry/lib/use-hover-capable';
import type { Icon } from './dial-menu/icons';
import { styles } from './dial-menu/styles';
import { Wheel } from './dial-menu/wheel';

export { ICONS as volvelleIcons } from './dial-menu/icons';

export const dialMenuMessages = {
  trigger: '{name}. Open the wheel',
  question: 'Where to?',
  space: 'Space',
  menu: 'Choose a destination',
  instructions:
    'Left and right select items. Down and up browse actions. Enter chooses. Escape cancels.',
};

export type DialMenuAction = {
  name: string;
  value: string;
  note: string;
};

export type DialMenuItem = {
  id: string;
  name: string;
  key: string;
  icon: Icon;
  value: string;
  note: string;
  actions: readonly DialMenuAction[];
};

export type DialMenuProps = {
  items: readonly DialMenuItem[];
  value?: string;
  defaultValue?: string;
  onChoose?: (item: DialMenuItem, action: DialMenuAction | null) => void;
  labels?: Partial<typeof dialMenuMessages>;
  className?: string;
};

export function DialMenu({
  items,
  value,
  defaultValue,
  onChoose,
  labels,
  className,
}: DialMenuProps) {
  const host = useRef<HTMLDivElement>(null);
  const wheel = useRef<Wheel | null>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === (value ?? selected)),
  );
  const t = useMessages('dial-menu', dialMenuMessages, labels);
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
      <div ref={host} className={cn('dial-menu', className)} />
    </>
  );
}
