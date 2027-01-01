import { cn } from '@/lib/utils';
import { edgeOf } from './squares';

const across = edgeOf(7, 16, 'start');
const down = edgeOf(12, 4, 'top');

export function Edge({ side, className }: { side: 'start' | 'top'; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={side === 'start' ? '0 0 7 16' : '0 0 12 4'}
      preserveAspectRatio={side === 'start' ? 'xMinYMid slice' : 'none'}
      shapeRendering="crispEdges"
      className={cn('pointer-events-none absolute fill-background', className)}
    >
      <path d={side === 'start' ? across : down} />
    </svg>
  );
}
