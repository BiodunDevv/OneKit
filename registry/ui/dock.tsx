'use client';

import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { createContext, type ReactNode, useContext, useId, useMemo, useRef } from 'react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';

type DockContextValue = {
  size: number;
  pillLayoutId: string;
  pointer: MotionValue<number>;
  magnification: number;
  distance: number;
};

const DockContext = createContext<DockContextValue | null>(null);

export interface DockProps {
  children: ReactNode;
  className?: string;
  size?: number;
  /** Size under the pointer. Set it to `size` to turn growth off. */
  magnification?: number;
  /** How far from an item the pointer starts to grow it. */
  distance?: number;
  /** Which edge the items stay lined up on. */
  align?: 'top' | 'middle' | 'bottom';
}

export function Dock({
  children,
  size = 44,
  magnification = 64,
  distance = 120,
  align = 'bottom',
  className,
}: DockProps) {
  const pillLayoutId = useId();
  const pointer = useMotionValue(Number.POSITIVE_INFINITY);
  const ctx = useMemo<DockContextValue>(
    () => ({ size, pillLayoutId, pointer, magnification, distance }),
    [size, pillLayoutId, pointer, magnification, distance],
  );

  return (
    <DockContext.Provider value={ctx}>
      <div
        onPointerMove={(event) => {
          if (event.pointerType === 'mouse') pointer.set(event.clientX);
        }}
        onPointerLeave={() => pointer.set(Number.POSITIVE_INFINITY)}
        style={{ height: size + 10 }}
        className={cn(
          'inline-flex gap-1.5 rounded-full border border-border bg-card/80 px-2 py-1 shadow-2xl backdrop-blur-xl',
          { top: 'items-start', middle: 'items-center', bottom: 'items-end' }[align],
          className,
        )}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export interface DockItemProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  active?: boolean;
  'aria-label'?: string;
}

export function DockItem({ children, className, onClick, active, ...rest }: DockItemProps) {
  const dock = useContext(DockContext);
  const reduce = useReducedMotion();
  const size = dock?.size ?? 44;
  const pillLayoutId = dock?.pillLayoutId ?? 'dock-pill';

  const pill = active ? (
    <motion.span
      layoutId={pillLayoutId}
      transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
      className="absolute inset-0.5 -z-10 rounded-full bg-muted/60"
    />
  ) : null;
  const item = useRef<HTMLDivElement>(null);
  const resting = useMotionValue(Number.POSITIVE_INFINITY);
  const away = useTransform(dock?.pointer ?? resting, (x) => {
    const box = item.current?.getBoundingClientRect();
    return box ? x - box.x - box.width / 2 : Number.POSITIVE_INFINITY;
  });
  const reach = dock?.distance ?? 120;
  const grown = useTransform(
    away,
    [-reach, 0, reach],
    [size, reduce ? size : (dock?.magnification ?? size), size],
  );
  const width = useSpring(grown, { mass: 0.1, stiffness: 180, damping: 14 });
  const sharedClass = cn(
    'relative flex shrink-0 items-center justify-center rounded-full text-foreground',
    className,
  );

  if (onClick) {
    return (
      <motion.button
        ref={item as never}
        type="button"
        onClick={onClick}
        aria-label={rest['aria-label']}
        aria-pressed={active}
        style={{ width, height: width }}
        className={cn(
          sharedClass,
          'cursor-pointer border-0 bg-transparent p-0 outline-none',
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        )}
      >
        {pill}
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div ref={item} style={{ width, height: width }} className={sharedClass}>
      {pill}
      {children}
    </motion.div>
  );
}

export function DockSeparator({ className }: { className?: string }) {
  return <span aria-hidden className={cn('mx-1 h-6 w-px self-center bg-border', className)} />;
}
