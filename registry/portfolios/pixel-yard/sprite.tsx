import { useMemo } from 'react';
import { inks, pathsOf } from './paint';

export interface SpriteProps {
  rows: string[];
  label?: string;
  className?: string;
}

export function Sprite({ rows, label, className }: SpriteProps) {
  const paths = useMemo(() => pathsOf(rows), [rows]);
  return (
    <svg
      viewBox={`0 0 ${rows[0]?.length ?? 1} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {paths.map(([ink, d]) => (
        <path key={ink} d={d} style={{ fill: inks[ink] }} />
      ))}
    </svg>
  );
}
