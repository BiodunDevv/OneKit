'use client';

import { Aperture, Orbit } from 'lucide-react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { EASE_IN_OUT, EASE_OUT } from '@/registry/lib/ease';
import { useLightStage } from '@/registry/lib/light-stage';
import { useMessages } from '@/registry/lib/messages';
import { cn } from '@/registry/lib/utils';
import { spectralDiffraction } from './diffraction';

export const holoPassMessages = {
  member: 'Member',
  role: 'Role',
  number: 'Number',
  replay: 'Replay',
  members: 'Members',
};

export interface HoloMember {
  id: string;
  name: string;
  number: string;
  title: string;
  portrait?: string;
}

export interface HoloPassProps {
  title: string;
  members: readonly HoloMember[];
  onSelect?: (member: HoloMember) => void;
  labels?: Partial<typeof holoPassMessages>;
  className?: string;
}

const lines = Array.from({ length: 28 }, (_, layer) => {
  const offset = layer * 4.1;
  return `M-8 ${54 + offset}Q92 ${10 + offset} 155 ${67 + offset}T286 ${66 + offset}Q335 ${65 + offset} 410 ${8 + offset}`;
});

export function HoloPass({ title, members, onSelect, labels, className }: HoloPassProps) {
  const t = useMessages('holoPass', holoPassMessages, labels);
  const [picked, setPicked] = useState(0);
  const busy = useRef(false);
  const task = useRef<ReturnType<typeof animate>>(undefined);
  const still = Boolean(useReducedMotion());
  const shift = useMotionValue(103);
  const x = useSpring(50, { damping: 32, stiffness: 280 });
  const y = useSpring(50, { damping: 32, stiffness: 280 });
  const tiltX = useTransform(y, [0, 100], [5, -5]);
  const tiltY = useTransform(x, [0, 100], [-6, 6]);
  const optics = useLightStage(spectralDiffraction, {
    amount: 1,
    grain: 0.09,
    interactive: true,
    paused: false,
    reduced: still,
    speed: 0,
  });
  const sleeveY = useMotionTemplate`${shift}%`;
  const sleeveOpacity = useTransform(shift, [28, 73, 101, 103], [1, 0.96, 0.22, 0]);
  const member = members[picked];

  useEffect(() => () => task.current?.stop(), []);

  const run = (index: number, replay = false) => {
    const next = members[index];
    if (!next || (!replay && index === picked) || busy.current) return;
    const land = () => {
      setPicked(index);
      if (!replay) onSelect?.(next);
    };
    if (still) return land();
    busy.current = true;
    task.current = animate(shift, 28, {
      duration: 0.31,
      ease: EASE_IN_OUT,
      onComplete: () => {
        land();
        task.current = animate(shift, [28, 28, 103], {
          duration: 0.65,
          times: [0, 0.42, 1],
          ease: [EASE_IN_OUT, EASE_OUT],
          onComplete: () => {
            busy.current = false;
          },
        });
      },
    });
  };

  if (!member) return null;

  return (
    <section data-slot="holo-pass" aria-label={title} className={cn('w-full max-w-sm', className)}>
      <div
        className="relative isolate aspect-[1.6]"
        onPointerLeave={() => {
          x.set(50);
          y.set(50);
        }}
        onPointerMove={(event) => {
          if (still || event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          x.set(((event.clientX - box.left) * 100) / box.width);
          y.set(((event.clientY - box.top) * 100) / box.height);
        }}
      >
        <motion.div
          className="absolute inset-0 isolate overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg"
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 920 }}
        >
          <canvas
            ref={optics}
            className="pointer-events-none absolute inset-0 size-full opacity-0"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
            preserveAspectRatio="none"
            viewBox="0 0 400 250"
          >
            <g fill="none" stroke="currentColor" strokeWidth=".66" opacity=".18">
              {lines.map((path) => (
                <path key={path} d={path} />
              ))}
              <path d="M16 19H384V231H16Z M11 24H389V226H11Z" />
            </g>
          </svg>
          <div className="relative grid h-full grid-rows-[auto_1fr_auto] gap-1 px-[6%] py-[5%]">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold text-sm leading-tight">{title}</p>
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span className="font-mono text-2xl tabular-nums">
                  {String(picked + 1).padStart(2, '0')}
                </span>
                <Aperture className="size-6" />
              </span>
            </div>
            <div className="grid min-h-0 grid-cols-[auto_1fr] items-center gap-4">
              {member.portrait ? (
                <img
                  alt=""
                  src={member.portrait}
                  width={96}
                  height={96}
                  className="size-20 rounded-md object-cover grayscale sm:size-24"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-20 place-items-center rounded-md border font-serif text-4xl sm:size-24"
                >
                  {member.name.slice(0, 1)}
                </span>
              )}
              <div className="grid min-w-0 gap-1 font-mono leading-tight">
                <span className="text-[0.6rem] uppercase opacity-70">{t('member')}</span>
                <strong className="truncate text-sm">{member.name}</strong>
                <span className="border-current/20 border-t pt-1 text-[0.6rem] uppercase opacity-70">
                  {t('role')}
                </span>
                <span className="truncate text-xs">{member.title}</span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-2 font-mono text-[0.65rem] uppercase">
              <span className="truncate">
                {t('number')} {member.number}
              </span>
              <Orbit aria-hidden="true" className="size-5 shrink-0" />
            </div>
          </div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-1 top-0 z-10 grid h-full place-items-center overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-xl [clip-path:polygon(0_0,39%_0,50%_8%,61%_0,100%_0,100%_100%,0_100%)]"
          style={{ opacity: sleeveOpacity, y: sleeveY }}
        >
          <Orbit className="size-12 opacity-30" />
        </motion.div>
      </div>
      <fieldset
        aria-label={t('members')}
        className="relative z-20 mx-auto mt-6 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-3xl border bg-muted p-1"
      >
        {members.map((entry, i) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={i === picked}
            onClick={() => run(i)}
            className={cn(
              'min-h-10 rounded-full px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
              i === picked ? 'bg-primary font-semibold text-primary-foreground' : 'hover:bg-card',
            )}
          >
            {entry.name.split(' ')[0]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => run(picked, true)}
          className="min-h-10 rounded-full px-3 text-muted-foreground text-sm outline-none hover:bg-card focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('replay')}
        </button>
      </fieldset>
    </section>
  );
}
