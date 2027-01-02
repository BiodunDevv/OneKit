import { type MotionValue, motion as m, useTransform } from 'motion/react';
import { surfacePaths } from './geometry';

export function Surface({
  center,
  lag,
  row,
  rise,
  vertical,
}: Record<'center' | 'lag' | 'row' | 'rise', MotionValue<number>> & {
  vertical: boolean;
}) {
  const shape = useTransform(
    () => surfacePaths(center.get(), lag.get(), row.get(), rise.get(), vertical).shape,
  );
  return (
    <svg
      className="ribbon-surface absolute inset-0"
      aria-hidden="true"
      viewBox={vertical ? '0 -120 1000 470' : '0 0 1000 350'}
    >
      <m.path d={shape} data-part="shape" fill="var(--surface)" />
      <m.path
        d={shape}
        data-part="line"
        fill="none"
        stroke="var(--edge)"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
