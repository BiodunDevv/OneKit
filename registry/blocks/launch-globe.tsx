'use client';

import { RotateCcw, TriangleAlert } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { EASE_OUT } from '@/lib/ease';
import { cn } from '@/lib/utils';

export type LaunchStatus = 'sending' | 'live' | 'failed';

export interface LaunchStop {
  id: string;
  name: string;
  across: number;
  down: number;
  icon?: ReactNode;
  failed?: boolean;
}

export interface LaunchGlobeProps {
  status?: LaunchStatus;
  stops?: LaunchStop[];
  icon?: ReactNode;
  seconds?: number;
  onReplay?: () => void;
  labels?: Partial<Record<LaunchStatus | 'replay' | 'globe', string>>;
  className?: string;
}

const defaults: LaunchStop[] = [
  { id: 'london', name: 'London', across: -1, down: 2 },
  { id: 'lagos', name: 'Lagos', across: 0, down: 4 },
  { id: 'new-york', name: 'New York', across: -3, down: 3 },
  { id: 'mumbai', name: 'Mumbai', across: 1, down: 3 },
  { id: 'tokyo', name: 'Tokyo', across: 3, down: 2 },
];

const words = {
  sending: 'On its way',
  live: 'Live everywhere',
  failed: 'One place did not answer',
  replay: 'Send again',
  globe: 'A globe with routes from the top to each place',
};

const W = 640;
const H = 380;
const R = 300;
const CX = W / 2;
const CY = R + 44;
const rad = Math.PI / 180;

const spot = (across: number, down: number) => {
  const lon = across * 21 * rad;
  const lat = (90 - down * 17) * rad;
  return { x: CX + R * Math.cos(lat) * Math.sin(lon), y: CY - R * Math.sin(lat) };
};

const meridian = (across: number, to: number) =>
  Array.from({ length: 25 }, (_, step) => {
    const { x, y } = spot(across, (to * step) / 24);
    return `${step ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join('');

const reach = (across: number, down: number) => {
  let total = 0;
  let last = spot(across, 0);
  for (let step = 1; step <= 12; step += 1) {
    const next = spot(across, (down * step) / 12);
    total += Math.hypot(next.x - last.x, next.y - last.y);
    last = next;
  }
  return total;
};

const styles = `
@keyframes launch-send{0%{stroke-dashoffset:calc(var(--tail)*1px)}80%,100%{stroke-dashoffset:calc(var(--tail)*1px - 1.4px)}}
@keyframes launch-beat{0%,54%{transform:scale(1)}61%{transform:scale(1.9)}78%,100%{transform:scale(1)}}
@keyframes launch-ring{0%{transform:scale(.9);opacity:0}15%{opacity:.5}100%{transform:scale(1.75);opacity:0}}
[data-slot=launch-globe] :is(.launch-send,.launch-beat){animation-duration:var(--lap);animation-delay:var(--late);animation-iteration-count:infinite;animation-fill-mode:both}
[data-slot=launch-globe] .launch-send{stroke-dasharray:calc(var(--tail)*1px) 3px;animation-name:launch-send;animation-timing-function:linear}
[data-slot=launch-globe] .launch-beat{animation-name:launch-beat;animation-timing-function:ease-in-out}
[data-slot=launch-globe] .launch-ring{animation:launch-ring 2.4s cubic-bezier(.2,.6,.35,1) infinite both}
[data-slot=launch-globe][data-moving=false] :is(.launch-send,.launch-beat,.launch-ring){animation-play-state:paused}
@media (prefers-reduced-motion:reduce){[data-slot=launch-globe] :is(.launch-send,.launch-beat,.launch-ring){animation:none}[data-slot=launch-globe] .launch-send{stroke-dasharray:none;opacity:.4}[data-slot=launch-globe] .launch-ring{opacity:0}}
`;

const comet = [
  { tail: 0.34, width: 1.5, opacity: 0.3 },
  { tail: 0.2, width: 2, opacity: 0.45 },
  { tail: 0.08, width: 2.75, opacity: 1 },
];

const DRAW = 0.85;
const layer = 'col-start-1 row-start-1 grid place-items-center';

export function LaunchGlobe({
  status = 'live',
  stops = defaults,
  icon,
  seconds = 1.6,
  onReplay,
  labels,
  className,
}: LaunchGlobeProps) {
  const text = { ...words, ...labels };
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { amount: 0.4 });
  const [met, setMet] = useState(false);
  if (seen && !met) setMet(true);
  const still = useReducedMotion() ?? false;
  const [resting, setResting] = useState(false);
  useEffect(() => {
    if (!resting) return;
    const timer = setTimeout(() => setResting(false), 420);
    return () => clearTimeout(timer);
  }, [resting]);
  const waiting = !still && (resting || !met);
  const stage = waiting ? 'waiting' : status;
  const ended = stage === 'live' || stage === 'failed';
  const again = !!onReplay || status === 'live';
  const wrong = (stop: LaunchStop, index: number) =>
    status === 'failed' && (stops.some((one) => one.failed) ? !!stop.failed : index === 0);
  const wait = (index: number) => (still ? 0 : 0.1 + index * 0.12);
  const far = Math.max(1, ...stops.map((stop) => reach(stop.across, stop.down)));
  const calm = still ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT };

  return (
    <div
      ref={root}
      data-slot="launch-globe"
      data-status={status}
      data-moving={seen}
      className={cn('@container relative w-full max-w-2xl text-foreground', className)}
    >
      <style>{styles}</style>
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={text.globe}
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id={`${id}fade`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="white" />
              <stop offset=".55" stopColor="white" stopOpacity=".7" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <mask id={`${id}mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect width={W} height={H} fill={`url(#${id}fade)`} />
            </mask>
            <radialGradient id={`${id}light`} cx=".5" cy="0" r=".9">
              <stop offset="0" stopColor="var(--card)" />
              <stop offset="1" stopColor="var(--card)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g mask={`url(#${id}mask)`}>
            <circle cx={CX} cy={CY} r={R} fill={`url(#${id}light)`} />
            <g stroke="var(--input)" strokeWidth="1" opacity=".6">
              <circle cx={CX} cy={CY} r={R} strokeWidth="1.5" />
              {[-3, -2, -1, 0, 1, 2, 3].map((across) => (
                <path key={across} d={meridian(across, 5.3)} />
              ))}
              {[1, 2, 3, 4, 5].map((down) => {
                const lat = (90 - down * 17) * rad;
                const y = CY - R * Math.sin(lat);
                const half = R * Math.cos(lat);
                return <path key={down} d={`M${CX - half} ${y}H${CX + half}`} />;
              })}
            </g>
          </g>
          {stops.map((stop, index) => {
            const failed = wrong(stop, index);
            const line = meridian(stop.across, stop.down);
            const lap = seconds * (0.7 + 0.55 * (reach(stop.across, stop.down) / far));
            const late = wait(index);
            return (
              <g key={stop.id} strokeLinecap="round">
                <motion.g
                  stroke="var(--primary)"
                  initial={false}
                  animate={{ opacity: stage === 'sending' ? 1 : 0 }}
                  transition={calm}
                >
                  <path d={line} strokeWidth="1.5" opacity=".2" />
                  {status === 'sending'
                    ? comet.map(({ tail, width, opacity }) => (
                        <path
                          key={tail}
                          d={line}
                          pathLength={1}
                          strokeWidth={width}
                          opacity={opacity}
                          className="launch-send"
                          style={{
                            ['--tail' as string]: tail,
                            ['--lap' as string]: `${lap}s`,
                            ['--late' as string]: `${index * 0.22}s`,
                          }}
                        />
                      ))
                    : null}
                </motion.g>
                <motion.path
                  d={line}
                  strokeWidth="2"
                  initial={false}
                  animate={{
                    pathLength: ended ? (failed ? 0.62 : 1) : 0,
                    opacity: ended ? 1 : 0,
                    stroke: failed ? 'var(--destructive)' : 'var(--success)',
                  }}
                  transition={
                    still
                      ? { duration: 0 }
                      : ended
                        ? {
                            pathLength: { duration: DRAW, delay: late, ease: [0.45, 0, 0.2, 1] },
                            opacity: { duration: 0.15, delay: late },
                            stroke: { duration: 0.3 },
                          }
                        : {
                            pathLength: { duration: 0, delay: 0.3 },
                            opacity: { duration: 0.28, ease: EASE_OUT },
                            stroke: { duration: 0, delay: 0.3 },
                          }
                  }
                />
              </g>
            );
          })}
        </svg>
        <span
          data-part="action"
          aria-hidden="true"
          className="-translate-1/2 absolute grid size-8 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg @md:size-11 [&_svg]:size-4 @md:[&_svg]:size-5"
          style={{ left: '50%', top: `${((CY - R) / H) * 100}%` }}
        >
          <motion.span
            initial={false}
            animate={{ opacity: stage === 'sending' ? 1 : 0 }}
            transition={calm}
            className="absolute inset-0"
          >
            {[0, -1.2].map((delay) => (
              <span
                key={delay}
                className="launch-ring absolute inset-0 rounded-2xl border border-primary"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </motion.span>
          {icon ?? (
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <title>Launch</title>
              <path d="M10 16V4m0 0L5 9m5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        <ul>
          {stops.map((stop, index) => {
            const { x, y } = spot(stop.across, stop.down);
            const failed = wrong(stop, index);
            const good = ended && !failed;
            const bad = ended && failed;
            const lap = seconds * (0.7 + 0.55 * (reach(stop.across, stop.down) / far));
            const landed = still || !ended ? 0 : wait(index) + DRAW * (failed ? 0.72 : 0.78);
            const swap = still
              ? { duration: 0 }
              : { duration: 0.28, delay: landed, ease: EASE_OUT };
            const show = (on: boolean) => ({ opacity: on ? 1 : 0, scale: on ? 1 : 0.5 });
            return (
              <li
                key={stop.id}
                className="-translate-1/2 absolute flex flex-col items-center"
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={
                    good && !still
                      ? { opacity: [0, 0.55, 0], scale: [0.85, 1.25, 1.7] }
                      : { opacity: 0, scale: 0.85 }
                  }
                  transition={
                    good && !still
                      ? { duration: 0.75, delay: landed, times: [0, 0.25, 1], ease: 'easeOut' }
                      : { duration: 0 }
                  }
                  className="absolute inset-0 rounded-xl border-2 border-success"
                />
                <motion.span
                  data-part="panel"
                  initial={false}
                  animate={{
                    scale: good && !still ? [1, 1.1, 1] : 1,
                    x: bad && !still ? [0, -3, 3, -2, 2, 0] : 0,
                  }}
                  transition={{ duration: 0.42, delay: landed, ease: 'easeInOut' }}
                  className="grid size-6 place-items-center rounded-xl border bg-card shadow-md @md:size-9 [&_svg]:size-3 @md:[&_svg]:size-4"
                >
                  <motion.span
                    initial={false}
                    animate={show(!bad && (!!stop.icon || !good))}
                    transition={swap}
                    className={cn(layer, 'text-muted-foreground')}
                  >
                    {stop.icon ?? (
                      <span
                        className={cn(
                          'size-1.5 rounded-full bg-current',
                          stage === 'sending' && 'launch-beat',
                        )}
                        style={{
                          ['--lap' as string]: `${lap}s`,
                          ['--late' as string]: `${index * 0.22}s`,
                        }}
                      />
                    )}
                  </motion.span>
                  {stop.icon ? null : (
                    <motion.svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={{ opacity: good ? 1 : 0 }}
                      transition={good ? { ...swap, duration: still ? 0 : 0.1 } : swap}
                      className="col-start-1 row-start-1 text-success"
                    >
                      <motion.path
                        d="M5 12.5 9.5 17 19 7.5"
                        initial={false}
                        animate={{ pathLength: good ? 1 : 0 }}
                        transition={
                          still
                            ? { duration: 0 }
                            : good
                              ? { duration: 0.32, delay: landed + 0.05, ease: EASE_OUT }
                              : { duration: 0, delay: 0.3 }
                        }
                      />
                    </motion.svg>
                  )}
                  <motion.span
                    initial={false}
                    animate={show(bad)}
                    transition={swap}
                    className={cn(layer, 'text-destructive')}
                  >
                    <TriangleAlert aria-hidden="true" />
                  </motion.span>
                </motion.span>
                <span className="absolute top-full mt-0.5 whitespace-nowrap font-medium text-[0.625rem] @md:mt-1 text-muted-foreground [text-shadow:0_0_3px_var(--background),0_0_3px_var(--background),0_0_6px_var(--background),0_0_8px_var(--background)] @md:text-xs">
                  {stop.name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-3 flex min-h-9 items-center justify-center text-sm">
        <div className="relative flex items-center">
          <motion.p
            key={status}
            role="status"
            initial={still ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={calm}
            className="font-medium"
          >
            {text[status]}
          </motion.p>
          {again ? (
            <motion.button
              type="button"
              aria-label={text.replay}
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={calm}
              onClick={() => {
                setResting(true);
                onReplay?.();
              }}
              className="absolute left-full ml-1.5 grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
            </motion.button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
