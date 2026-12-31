'use client';

import { Check, CirclePause, Eye, TriangleAlert } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { type CSSProperties, useEffect, useRef } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { cn } from '@/registry/lib/utils';

export const orbFaceMessages = {
  idle: 'Assistant is ready',
  listening: 'Assistant is listening',
  thinking: 'Assistant is thinking',
  speaking: 'Assistant is speaking',
  paused: 'Assistant is paused',
  review: 'Assistant wants you to check something',
  done: 'Assistant is done',
  blocked: 'Assistant is stuck',
};

export type OrbMood = keyof typeof orbFaceMessages;

const eyes: Record<OrbMood, readonly [number, number, number, number, number]> = {
  idle: [30, 30, -1.5, -3, 11.5],
  listening: [36, 36, 0, -10, 14],
  thinking: [21, 26, 4, -8, 11.5],
  speaking: [30, 30, 0, -3, 11.5],
  paused: [8, 8, -1.5, 0, 11.5],
  review: [29, 31, 4, -3, 11.5],
  done: [29, 29, 0, -4, 12.5],
  blocked: [17, 17, -1, 5, 11.5],
};

const cues = { paused: CirclePause, review: Eye, done: Check, blocked: TriangleAlert };

const styles = `
.ok-orb{position:relative;display:inline-grid;width:var(--orb);height:var(--orb);line-height:0;isolation:isolate}
.ok-orb-body{position:absolute;inset:0;overflow:hidden;border-radius:9999px;clip-path:circle(50%);background:var(--ember-via);box-shadow:inset 0 calc(var(--orb) * -.07) calc(var(--orb) * .14) color-mix(in oklab,var(--ember-from) 70%,transparent)}
.ok-orb-halo{position:absolute;inset:0;border-radius:9999px;box-shadow:0 0 calc(var(--orb) * .24) color-mix(in oklab,var(--ember-via) 40%,transparent)}
.ok-orb-turn{position:absolute;inset:-30%;border-radius:9999px;filter:blur(calc(var(--orb) * .09));background:conic-gradient(from 20deg,var(--ember-from),transparent 28%,var(--ember-to) 48%,transparent 72%,var(--ember-from))}
.ok-orb-back{inset:-30%;background:conic-gradient(from 200deg,var(--ember-to),transparent 30%,var(--ember-from) 55%,transparent 80%);opacity:.6}
.ok-orb-sheen{position:absolute;inset:0;border-radius:9999px;background:radial-gradient(circle at 32% 24%,color-mix(in oklab,white 50%,transparent),transparent 42%)}
.ok-orb-eyes{position:absolute;inset:0;width:100%;height:100%;color:white;filter:drop-shadow(0 1px 2px color-mix(in oklab, var(--foreground) 25%, transparent))}
.ok-orb-look{transform:translate(var(--gaze-x,0%),var(--gaze-y,0%))}
.ok-orb-eyes rect{transition:y .22s ease-out,height .22s ease-out,x .22s ease-out}
.ok-orb-cue{position:absolute;top:0;left:calc(100% - 12px);display:grid;place-items:center;width:32px;height:32px;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground)}
@media (prefers-reduced-motion:no-preference){
.ok-orb-turn{animation:ok-orb-spin var(--speed) linear infinite}
.ok-orb-back{animation:ok-orb-spin calc(var(--speed) * 1.4) linear infinite reverse}
.ok-orb[data-mood=thinking] .ok-orb-body{animation:ok-orb-breathe 1.4s ease-in-out infinite}
.ok-orb[data-mood=idle] .ok-orb-eyes{animation:ok-orb-blink 6.8s ease-in-out infinite}
.ok-orb[data-mood=speaking] .ok-orb-body{animation:ok-orb-breathe .62s ease-in-out infinite}
.ok-orb-face{animation:ok-orb-settle .5s cubic-bezier(.22,1,.36,1)}
}
@keyframes ok-orb-spin{to{rotate:360deg}}
@keyframes ok-orb-breathe{50%{scale:1.035}}
@keyframes ok-orb-blink{0%,43%,47%,100%{scale:1 1}45%{scale:1 .12}}
@keyframes ok-orb-settle{30%{transform:translateY(2%) scale(1.06,.95)}60%{transform:translateY(-4%) scale(.98,1.04)}}
`;

export interface OrbFaceProps {
  mood?: OrbMood;
  size?: number;
  follow?: boolean;
  labels?: Partial<typeof orbFaceMessages>;
  className?: string;
}

export function OrbFace({
  mood = 'idle',
  size = 168,
  follow = true,
  labels,
  className,
}: OrbFaceProps) {
  const t = useMessages('orbFace', orbFaceMessages, labels);
  const still = Boolean(useReducedMotion());
  const root = useRef<HTMLSpanElement>(null);
  const watching =
    follow && !still && (mood === 'idle' || mood === 'listening' || mood === 'speaking');

  useEffect(() => {
    const element = root.current;
    if (!element || !watching) return;
    let frame = 0;
    let last = 0;
    let x = 0;
    let y = 0;
    let goalX = 0;
    let goalY = 0;
    const step = (now: number) => {
      const weight = 1 - Math.exp(-Math.min(now - (last || now - 16), 46) / 70);
      last = now;
      x += (goalX - x) * weight;
      y += (goalY - y) * weight;
      element.style.setProperty('--gaze-x', `${x.toFixed(2)}%`);
      element.style.setProperty('--gaze-y', `${y.toFixed(2)}%`);
      frame = Math.abs(goalX - x) + Math.abs(goalY - y) > 0.05 ? requestAnimationFrame(step) : 0;
      if (!frame) last = 0;
    };
    const aim = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = element.getBoundingClientRect();
      const dx = event.clientX - box.left - box.width / 2;
      const dy = event.clientY - box.top - box.height / 2;
      const far = Math.hypot(dx, dy, box.width * 0.51);
      goalX = (14 * dx) / far;
      goalY = (10 * dy) / far;
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener('pointermove', aim, { passive: true });
    return () => {
      window.removeEventListener('pointermove', aim);
      cancelAnimationFrame(frame);
      element.style.removeProperty('--gaze-x');
      element.style.removeProperty('--gaze-y');
    };
  }, [watching]);

  const [left, right, x, y, apart] = eyes[mood];
  const Cue = mood in cues ? cues[mood as keyof typeof cues] : null;
  const speed = mood === 'thinking' ? '2.8s' : mood === 'speaking' ? '7s' : '16s';

  return (
    <span
      ref={root}
      role="img"
      aria-label={t(mood)}
      data-slot="orb-face"
      data-mood={mood}
      className={cn('ok-orb', className)}
      style={{ '--orb': `${size}px`, '--speed': speed } as CSSProperties}
    >
      <style href="onekit-orb-face" precedence="default">
        {styles}
      </style>
      <span key={mood} className="ok-orb-face absolute inset-0">
        <span className="ok-orb-halo" />
        <span className="ok-orb-body">
          <span className="ok-orb-turn" />
          <span className="ok-orb-turn ok-orb-back" />
          <span className="ok-orb-sheen" />
        </span>
        <svg aria-hidden="true" className="ok-orb-eyes" viewBox="0 0 100 100">
          <g className="ok-orb-look">
            <g transform={`translate(${x} ${y})`}>
              {[left, right].map((height, i) => {
                const center = 50 + (i ? apart : -apart);
                return mood === 'done' ? (
                  <path
                    key={center}
                    d={`M${center - 5} 50 Q${center} 36 ${center + 5} 50`}
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="7"
                  />
                ) : (
                  <rect
                    key={center}
                    x={center - 5}
                    y={48 - height / 2}
                    width="10"
                    height={height}
                    rx="5"
                    fill="currentColor"
                  />
                );
              })}
            </g>
          </g>
        </svg>
      </span>
      {Cue ? (
        <span aria-hidden="true" className="ok-orb-cue">
          <Cue size={16} />
        </span>
      ) : null}
    </span>
  );
}
