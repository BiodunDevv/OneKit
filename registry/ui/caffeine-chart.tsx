'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { cn } from '@/registry/lib/utils';

export const caffeineChartMessages = {
  title: 'Caffeine',
  summary: 'Doses: {count} · {total} mg · Half-life {half} h',
  timeline: 'Timeline. Use the arrow keys to read the level.',
  bed: 'Bed {time}',
  left: '{amount} mg left',
  peak: 'Peak {amount} mg · {time}',
  dose: '{label}, {amount} mg at {time}. Use the arrow keys to move it.',
};

export interface CaffeineDose {
  label: string;
  amount: number;
  hour: number;
}

export interface CaffeineChartProps {
  doses: readonly CaffeineDose[];
  onDosesChange?: (doses: CaffeineDose[]) => void;
  bedtime?: number;
  halfLife?: number;
  labels?: Partial<typeof caffeineChartMessages>;
  className?: string;
}

const WIDTH = 420;
const HEIGHT = 222;
const FLOOR = 196;
const FIRST = 6;
const SPAN = 24;
const ticks = [6, 12, 18, 24, 30];

const clock = (hour: number) => {
  const minutes = Math.round(hour * 60);
  return `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
};
const within = (hour: number) => Math.min(FIRST + SPAN, Math.max(FIRST, hour));
const xFor = (hour: number) => ((hour - FIRST) * WIDTH) / SPAN;
const across = (hour: number) => `${(xFor(within(hour)) * 100) / WIDTH}%`;

function relief(doses: readonly CaffeineDose[], halfLife: number) {
  const amount = (at: number) =>
    doses.reduce((sum, dose) => {
      const age = at - dose.hour;
      return age <= 0
        ? sum
        : sum + dose.amount * (1 - Math.exp(-age * 3.8)) * 2 ** (-age / halfLife);
    }, 0);
  let crest = FIRST;
  for (let i = 1; i <= 192; i++) {
    const at = FIRST + i / 8;
    if (amount(at) > amount(crest)) crest = at;
  }
  const peak = Math.max(50, amount(crest));
  const yFor = (value: number) => FLOOR - (value / peak) * 157;
  const tones = Array.from({ length: 11 }, () => '');
  const accents = doses.map(() => Array.from({ length: 4 }, () => ''));
  for (let x = 1.5; x < WIDTH; x += 3) {
    const at = FIRST + (x * SPAN) / WIDTH;
    const top = yFor(amount(at));
    const slope = Math.max(0, ((amount(at + 0.06) - amount(at - 0.06)) / peak) * 18);
    let latest = -1;
    doses.forEach((dose, i) => {
      if (dose.hour < at && dose.hour > (doses[latest]?.hour ?? Number.NEGATIVE_INFINITY))
        latest = i;
    });
    const age = at - (doses[latest]?.hour ?? at + 99);
    for (let y = FLOOR - 2; y > top - 8; y -= 3) {
      const rim = Math.exp(-Math.max(0, y - top) / 30);
      const body = Math.max(0, 1 - (y - top) / Math.max(18, FLOOR - top));
      const noise = (Math.sin(x * 13.13 + y * 7.23) + 1) * 0.033;
      const front = Math.min(1, slope) * (0.5 + 0.5 * rim) * body;
      const cover = y >= top ? 1 : Math.max(0, 1 - (top - y) / 8) * 0.29;
      const light = cover * (0.022 + body * 0.19 + rim * 0.14 + noise + front * 0.78);
      const tone = Math.max(0, Math.min(10, Math.round(light * 11)));
      if (!tone) continue;
      const size = (0.8 + tone * 0.112).toFixed(2);
      const cell = `M${x} ${y}h${size}v${size}h-${size}Z`;
      tones[tone] += cell;
      const ink = accents[latest];
      if (ink && age < 1.25 && cover > 0.5) {
        const glow = Math.max(0, Math.min(3, Math.round((front * 2.8 + rim * 0.4) * 4)));
        if (glow) ink[glow] += cell;
      }
    }
  }
  return { amount, crest, yFor, tones, accents };
}

export function CaffeineChart({
  doses,
  onDosesChange,
  bedtime = 23,
  halfLife = 5,
  labels,
  className,
}: CaffeineChartProps) {
  const t = useMessages('caffeineChart', caffeineChartMessages, labels);
  const still = Boolean(useReducedMotion());
  const [picked, setPicked] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [moved, setMoved] = useState<Record<string, number>>({});
  const [draft, setDraft] = useState<{ index: number; hour: number } | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const grab = useRef<{ index: number; pointer: number; start: number; hour: number } | null>(null);
  const sorted = useMemo(() => [...doses].sort((a, b) => a.hour - b.hour), [doses]);
  const planned = useMemo(
    () =>
      sorted.map((dose, i) => ({
        ...dose,
        hour: draft?.index === i ? draft.hour : (moved[dose.label] ?? dose.hour),
      })),
    [sorted, moved, draft],
  );
  const { amount, crest, yFor, tones, accents } = useMemo(
    () => relief(planned, halfLife),
    [planned, halfLife],
  );
  const active = draft?.index ?? hovered ?? picked;
  const chosen = active === null ? undefined : planned[active];
  const bed = within(bedtime);
  const mg = (at: number) => Math.round(amount(at));

  const move = (index: number, next: number) => {
    const dose = planned[index];
    if (!dose) return;
    setMoved((before) => ({ ...before, [dose.label]: next }));
    onDosesChange?.(planned.map((item, i) => (i === index ? { ...item, hour: next } : item)));
  };

  return (
    <section
      data-slot="caffeine-chart"
      aria-label={t('title')}
      className={cn(
        'w-full max-w-lg rounded-2xl border bg-card p-4 font-mono text-card-foreground sm:p-5',
        className,
      )}
    >
      <div className="text-sm uppercase tracking-wide">{t('title')}</div>
      <div className="mt-1 text-muted-foreground text-xs">
        {t('summary', {
          count: sorted.length,
          total: sorted.reduce((sum, dose) => sum + dose.amount, 0),
          half: halfLife,
        })}
      </div>
      <div className="mx-3 mt-4 sm:mx-5">
        <div ref={track} className="relative touch-pan-y">
          {/* biome-ignore lint/a11y/useSemanticElements: A slider over a drawing, not a form field. */}
          <div
            role="slider"
            tabIndex={0}
            aria-label={t('timeline')}
            aria-valuemin={FIRST}
            aria-valuemax={FIRST + SPAN}
            aria-valuenow={hour ?? bed}
            aria-valuetext={`${clock(hour ?? bed)}, ${mg(hour ?? bed)} mg`}
            className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                setHour(within((hour ?? bed) + (event.key === 'ArrowLeft' ? -0.5 : 0.5)));
              } else if (event.key === 'Escape') setHour(null);
            }}
            onPointerLeave={() => setHour(null)}
            onPointerMove={(event) => {
              if (grab.current) return;
              const box = event.currentTarget.getBoundingClientRect();
              setHour(within(FIRST + SPAN * ((event.clientX - box.left) / box.width)));
            }}
          >
            <svg
              aria-hidden="true"
              className="block w-full overflow-visible"
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            >
              <path
                className="fill-none stroke-border"
                d={`M0 ${FLOOR}H${WIDTH}M0 ${yFor(50)}H${WIDTH}`}
                strokeDasharray="2 3"
              />
              <g className="fill-primary dark:fill-foreground">
                {tones.map((path, i) =>
                  path ? <path key={path} d={path} fillOpacity={i / 10} /> : null,
                )}
              </g>
              {accents.map((levels, i) => (
                <motion.g
                  key={sorted[i]?.label}
                  className="fill-ember-via"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0 }}
                  transition={{ duration: still ? 0 : 0.23 }}
                >
                  {levels.map((path, level) =>
                    path ? <path key={path} d={path} fillOpacity={0.28 + level * 0.24} /> : null,
                  )}
                </motion.g>
              ))}
              <path className="stroke-foreground/30" d={`M${xFor(bed)} 19V${FLOOR}`} />
              {hour === null ? null : (
                <circle className="fill-primary" cx={xFor(hour)} cy={yFor(amount(hour))} r={3} />
              )}
            </svg>
          </div>
          <div
            className="pointer-events-none absolute top-0 whitespace-nowrap text-[0.65rem] leading-tight"
            style={{ left: across(bed), transform: bed >= 22 ? 'translateX(-104%)' : undefined }}
          >
            <div>{t('bed', { time: clock(bed) })}</div>
            <div className="text-muted-foreground">{t('left', { amount: mg(bed) })}</div>
          </div>
          {hour === null ? null : (
            <output
              className="pointer-events-none absolute whitespace-nowrap rounded-md border bg-popover px-1.5 py-0.5 text-[0.65rem] text-popover-foreground"
              style={{
                left: across(hour),
                top: `${(yFor(amount(hour)) * 100) / HEIGHT}%`,
                transform: hour > 22 ? 'translate(-100%, -100%)' : 'translateY(-100%)',
              }}
            >
              {clock(hour)} · {mg(hour)} mg
            </output>
          )}
          {planned.map((dose, i) => (
            <button
              key={dose.label}
              type="button"
              aria-label={t('dose', {
                label: dose.label,
                amount: dose.amount,
                time: clock(dose.hour),
              })}
              aria-pressed={picked === i}
              className="absolute bottom-0 z-10 grid size-10 -translate-x-1/2 translate-y-1/4 cursor-ew-resize touch-none place-items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ left: across(dose.hour) }}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(null)}
              onClick={(event) => {
                if (!event.detail) setPicked(picked === i ? null : i);
              }}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                move(i, within(dose.hour + (event.key === 'ArrowLeft' ? -0.25 : 0.25)));
              }}
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                grab.current = {
                  index: i,
                  pointer: event.pointerId,
                  start: event.clientX,
                  hour: dose.hour,
                };
                setHour(null);
              }}
              onPointerMove={(event) => {
                const from = grab.current;
                const width = track.current?.clientWidth;
                if (from?.pointer !== event.pointerId || !width) return;
                const distance = event.clientX - from.start;
                if (Math.abs(distance) < 3 && !draft) return;
                const at = Math.round((from.hour + (distance * SPAN) / width) * 60) / 60;
                setDraft({ index: from.index, hour: within(at) });
              }}
              onPointerUp={() => {
                grab.current = null;
                setPicked(i);
                if (!draft) return;
                move(draft.index, draft.hour);
                setDraft(null);
              }}
              onLostPointerCapture={() => {
                grab.current = null;
                setDraft(null);
              }}
            >
              <span
                className={cn(
                  'block size-2 rounded-full bg-primary',
                  active === i && 'size-2.5 bg-ember-via',
                )}
              />
            </button>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex justify-between text-[0.6rem] text-muted-foreground"
        >
          {ticks.map((tick) => (
            <span key={tick}>{clock(tick).slice(0, 2)}</span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex min-h-4 flex-wrap justify-between gap-2 text-muted-foreground text-xs">
        <span>{t('peak', { amount: mg(crest), time: clock(crest) })}</span>
        {chosen ? (
          <span className="text-foreground">
            {chosen.label} · {clock(chosen.hour)} · {chosen.amount} mg
          </span>
        ) : null}
      </div>
    </section>
  );
}
