'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type KeyboardEvent, type ReactElement, type ReactNode, useId, useState } from 'react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import {
  CenterMorphModal,
  CenterMorphModalContent,
  CenterMorphModalTrigger,
} from '@/registry/ui/center-morph-modal';

export const settingsDialogMessages = {
  title: 'Settings',
  sections: 'Settings sections',
};

export type SettingsDialogMessages = typeof settingsDialogMessages;

export interface SettingsDialogSection {
  id: string;
  name: string;
  icon?: ReactNode;
  about?: string;
  content: ReactNode;
}

export interface SettingsDialogProps {
  sections: SettingsDialogSection[];
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  section?: string;
  defaultSection?: string;
  onSectionChange?: (id: string) => void;
  className?: string;
  labels?: Partial<SettingsDialogMessages>;
}

export function SettingsDialog({
  sections,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  section: given,
  defaultSection,
  onSectionChange,
  className,
  labels,
}: SettingsDialogProps) {
  const t = useMessages('settingsDialog', settingsDialogMessages, labels);
  const still = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState(defaultSection ?? sections[0]?.id);
  const current = given ?? inner;
  const shown = sections.find((item) => item.id === current) ?? sections[0];

  const pick = (next: string) => {
    document
      .getElementById(`${id}-${next}`)
      ?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' });
    if (given === undefined) setInner(next);
    onSectionChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const at = sections.findIndex((item) => item.id === shown?.id);
    const last = sections.length - 1;
    const to = {
      ArrowDown: at === last ? 0 : at + 1,
      ArrowRight: at === last ? 0 : at + 1,
      ArrowUp: at === 0 ? last : at - 1,
      ArrowLeft: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    }[event.key];
    const next = to === undefined ? undefined : sections[to];
    if (!next) return;
    event.preventDefault();
    pick(next.id);
    document.getElementById(`${id}-${next.id}`)?.focus({ preventScroll: true });
  };

  return (
    <CenterMorphModal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <CenterMorphModalTrigger>{trigger}</CenterMorphModalTrigger> : null}
      <CenterMorphModalContent
        ariaLabel={t('title')}
        opening="grow"
        className={cn('max-w-3xl', className)}
      >
        <div className="flex h-[min(34rem,calc(100dvh-6rem))] flex-col text-foreground sm:flex-row">
          <div className="flex shrink-0 flex-col gap-2 border-b p-3 sm:w-52 sm:border-r sm:border-b-0">
            <h2 className="px-2.5 py-1.5 font-semibold">{t('title')}</h2>
            <div
              role="tablist"
              aria-label={t('sections')}
              onKeyDown={onKeyDown}
              className="flex gap-0.5 overflow-x-auto [scrollbar-width:none] sm:flex-col sm:overflow-y-auto"
            >
              {sections.map((item) => {
                const on = item.id === shown?.id;
                return (
                  <button
                    key={item.id}
                    id={`${id}-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`${id}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(item.id)}
                    className={cn(
                      'relative isolate flex h-9 shrink-0 items-center gap-2.5 rounded-xl px-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 [&_svg]:size-4',
                      on
                        ? 'font-medium text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {on ? (
                      <motion.span
                        aria-hidden="true"
                        layoutId={`${id}-on`}
                        transition={still ? { duration: 0 } : SPRING_LAYOUT}
                        className="absolute inset-0 -z-10 rounded-xl bg-muted"
                      />
                    ) : null}
                    {item.icon}
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
          {shown ? (
            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-${shown.id}`}
              className="min-h-0 min-w-0 flex-1 overflow-y-auto p-5 sm:p-6"
            >
              <h3 className="pr-10 font-semibold text-lg tracking-tight">{shown.name}</h3>
              {shown.about ? (
                <p className="mt-0.5 pr-10 text-muted-foreground text-sm">{shown.about}</p>
              ) : null}
              <div key={shown.id} className="mt-5">
                {shown.content}
              </div>
            </div>
          ) : null}
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
}
