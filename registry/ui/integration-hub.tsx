'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useId } from 'react';
import { cn } from '@/lib/utils';

export interface BeamNode {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface IntegrationHubProps {
  /** Send into the centre from the left. */
  from: BeamNode[];
  /** Fed from the centre on the right. */
  to: BeamNode[];
  /** Your logo, in the middle. */
  center: ReactNode;
  /** Seconds for one pulse. */
  duration?: number;
  className?: string;
}

const spot = (index: number, count: number) => ((index + 0.5) / count) * 100;

function curve(side: 'from' | 'to', y: number) {
  return side === 'from' ? `M 8 ${y} C 30 ${y}, 30 50, 50 50` : `M 50 50 C 70 50, 70 ${y}, 92 ${y}`;
}

export function IntegrationHub({
  from,
  to,
  center,
  duration = 2.4,
  className,
}: IntegrationHubProps) {
  const still = useReducedMotion();
  const id = `beam${useId().replaceAll(':', '')}`;
  const sides = [
    { side: 'from', nodes: from, x: 8 },
    { side: 'to', nodes: to, x: 92 },
  ] as const;

  return (
    <div className={cn('relative h-72 w-full max-w-xl', className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
            <stop stopColor="var(--ember-from)" />
            <stop offset="0.5" stopColor="var(--ember-to)" />
            <stop offset="1" stopColor="var(--ember-via)" />
          </linearGradient>
        </defs>
        {sides.flatMap(({ side, nodes }) =>
          nodes.map((node, index) => {
            const d = curve(side, spot(index, nodes.length));
            return (
              <g key={node.id}>
                <path
                  d={d}
                  stroke="var(--border)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={d}
                  stroke={`url(#${id})`}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.22 1.4"
                  initial={{ strokeDashoffset: 0.22 }}
                  animate={{ strokeDashoffset: still ? 0.22 : -1.4 }}
                  transition={{
                    duration,
                    delay: (side === 'to' ? duration / 2 : 0) + index * 0.25,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'linear',
                  }}
                />
              </g>
            );
          }),
        )}
      </svg>
      {sides.map(({ side, nodes, x }) => (
        <ul key={side} aria-label={side === 'from' ? 'Sources' : 'Targets'}>
          {nodes.map((node, index) => (
            <li
              key={node.id}
              style={{ left: `${x}%`, top: `${spot(index, nodes.length)}%` }}
              className="-translate-x-1/2 -translate-y-1/2 absolute grid size-12 place-items-center rounded-full border border-border bg-card shadow-lg [&>svg]:size-5"
            >
              {node.icon}
              <span className="sr-only">{node.label}</span>
            </li>
          ))}
        </ul>
      ))}
      <div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 grid size-20 place-items-center rounded-3xl border border-border bg-card shadow-2xl">
        {center}
      </div>
    </div>
  );
}
