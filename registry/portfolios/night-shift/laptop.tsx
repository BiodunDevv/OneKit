'use client';

import { BookOpen, type LucideIcon, MailOpen, Mic, Waves } from 'lucide-react';
import { type MotionValue, motion, useMotionTemplate } from 'motion/react';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { Dock, DockItem } from '@/registry/ui/dock';
import { MacBook } from '@/registry/ui/macbook';
import { Photo } from '../shared/photo';
import type { AppIcon, NightShiftContent } from './types';

export const icons: Record<AppIcon, LucideIcon> = {
  book: BookOpen,
  mic: Mic,
  waves: Waves,
  letter: MailOpen,
};

export function Laptop({
  lid,
  children,
  className,
}: {
  lid?: MotionValue<number>;
  children: ReactNode;
  className?: string;
}) {
  const turn = useMotionTemplate`${lid ?? 0}deg`;
  return (
    <motion.div style={{ '--lid': lid ? turn : '0deg' } as never} className={className}>
      <MacBook className="max-w-none [&>div:first-child]:origin-bottom [&>div:first-child]:[transform:perspective(190cqw)_rotateX(var(--lid))]">
        {children}
      </MacBook>
    </motion.div>
  );
}

export function Desktop({ content }: { content: NightShiftContent }) {
  const { projects, wallpaper, words } = content;
  const [now, setNow] = useState(projects[0]?.slug);
  const shown = projects.find((item) => item.slug === now);
  const Icon = shown ? icons[shown.icon] : null;
  return (
    <div className="relative size-full text-start text-[3cqw] text-foreground sm:text-[1.75cqw]">
      <Photo
        first
        photo={{ ...wallpaper, about: '' }}
        sizes="(min-width: 64rem) 60rem, 100vw"
        className="absolute inset-0"
      />
      <div className="absolute inset-x-0 top-[7%] bottom-[24%] grid place-items-center sm:top-[8%] sm:bottom-[18%]">
        {shown && Icon ? (
          <div
            key={shown.slug}
            aria-live="polite"
            className="flex h-full w-[88%] flex-col overflow-hidden rounded-[2cqw] border border-border bg-card text-card-foreground shadow-2xl transition-[opacity,scale] duration-300 ease-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0 sm:w-[58%] sm:rounded-[1.2cqw]"
          >
            <p className="flex items-center gap-[1cqw] border-border border-b px-[2.4cqw] py-[1cqw] font-semibold sm:px-[1.6cqw] sm:py-[0.9cqw]">
              <Icon aria-hidden="true" className="size-[1.1em]" />
              {shown.name}
              <span className="ms-auto font-normal text-muted-foreground max-sm:hidden">
                {shown.who}
              </span>
            </p>
            <div className="flex flex-1 flex-col justify-end gap-[1.1cqw] p-[2cqw] leading-snug sm:gap-[1.3cqw] sm:p-[1.8cqw]">
              <p className="ms-auto max-w-[80%] rounded-[1.6cqw] rounded-ee-none bg-primary px-[2cqw] py-[0.9cqw] text-primary-foreground sm:px-[1.4cqw] sm:py-[0.9cqw]">
                {shown.talk.ask}
              </p>
              <div className="max-w-[88%] transition-[opacity,translate] delay-500 duration-500 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0">
                <p className="rounded-[1.6cqw] rounded-es-none bg-muted px-[2cqw] py-[0.9cqw] sm:px-[1.4cqw] sm:py-[0.9cqw]">
                  {shown.talk.answer}
                </p>
                <p className="mt-[0.9cqw] text-[0.82em] text-muted-foreground">{shown.talk.from}</p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
      <fieldset className="absolute inset-x-0 bottom-[3%] m-0 flex justify-center border-0 p-0">
        <legend className="sr-only">{words.apps}</legend>
        <Dock size={42} magnification={58} className="rounded-2xl bg-card max-sm:scale-90">
          {projects.map((item) => {
            const Each = icons[item.icon];
            return (
              <DockItem
                key={item.slug}
                aria-label={item.name}
                active={item.slug === now}
                onClick={() => setNow(item.slug)}
              >
                <span
                  className={cn(
                    'grid size-[82%] place-items-center rounded-[28%] transition-colors duration-200',
                    item.slug === now
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-foreground text-background',
                  )}
                >
                  <Each aria-hidden="true" className="size-1/2" />
                </span>
              </DockItem>
            );
          })}
        </Dock>
      </fieldset>
    </div>
  );
}
