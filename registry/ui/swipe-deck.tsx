'use client';

import { Heart, RotateCcw, X } from 'lucide-react';
import {
  AnimatePresence,
  type AnimationPlaybackControls,
  animate,
  type MotionValue,
  motion,
  type PanInfo,
  useMotionValue,
  useMotionValueEvent,
  usePresence,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { EASE_OUT, SPRING_LAYOUT, SPRING_PRESS } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { TOUCH_GESTURE_CLASS } from '@/lib/touch';
import { useControllable } from '@/lib/use-controllable';
import { cn } from '@/lib/utils';
import { Tooltip } from '@/registry/ui/tooltip';

export const swipeDeckMessages = {
  label: 'Card deck',
  card: 'Card {index} of {count}',
  left: 'Pass',
  right: 'Like',
  undo: 'Undo',
  swipedLeft: 'Passed on {label}',
  swipedRight: 'Liked {label}',
  restored: 'Brought back {label}',
  empty: 'No more cards',
};

export type SwipeDeckMessages = typeof swipeDeckMessages;

export type SwipeDirection = 'left' | 'right';

export interface SwipeDeckItem {
  id: string;
  label: string;
}

export interface SwipeDeckDecision {
  id: string;
  direction: SwipeDirection;
}

export interface SwipeDeckProps<T extends SwipeDeckItem> {
  items: T[];
  renderCard: (item: T) => ReactNode;
  value?: SwipeDeckDecision[];
  defaultValue?: SwipeDeckDecision[];
  onValueChange?: (value: SwipeDeckDecision[]) => void;
  onSwipe?: (item: T, direction: SwipeDirection) => void;
  onUndo?: (item: T, direction: SwipeDirection) => void;
  threshold?: number;
  visible?: number;
  controls?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  empty?: ReactNode;
  'aria-label'?: string;
  labels?: Partial<SwipeDeckMessages>;
  className?: string;
  cardClassName?: string;
}

const NONE: SwipeDeckDecision[] = [];
const DEPTH_SCALE = 0.05;
const DEPTH_OFFSET = 12;
const ROTATE_PER_PX = 0.07;
const MAX_ROTATE = 20;
const FLICK_VELOCITY = 600;
const FLICK_DISTANCE = 30;
const FLING = { type: 'spring', stiffness: 180, damping: 30, mass: 0.6 } as const;
const EXIT_DURATION = 0.3;
const OFFSCREEN = 1.4;
const WOBBLE = { stiffness: 260, damping: 12, mass: 0.6 } as const;
const SHEAR_SPEED = 1800;
const MAX_SHEAR = 7;
const SPRING_BACK = { type: 'spring', stiffness: 320, damping: 16, mass: 0.8 } as const;
const MAX_LIFT = 90;
const rubber = (value: number) =>
  Math.sign(value) * MAX_LIFT * (1 - 1 / (1 + (Math.abs(value) * 0.55) / MAX_LIFT));
const FROZEN = -1e6;

const poseScale = (depth: number) => 1 - depth * DEPTH_SCALE;
const poseY = (depth: number) => depth * DEPTH_OFFSET;

export function SwipeDeck<T extends SwipeDeckItem>({
  items,
  renderCard,
  value,
  defaultValue = NONE,
  onValueChange,
  onSwipe,
  onUndo,
  threshold = 110,
  visible = 3,
  controls = true,
  leftIcon,
  rightIcon,
  empty,
  'aria-label': ariaLabel,
  labels,
  className,
  cardClassName,
}: SwipeDeckProps<T>) {
  const t = useMessages('swipeDeck', swipeDeckMessages, labels);
  const reduce = useReducedMotion() ?? false;
  const [decisions, setDecisions] = useControllable(value, defaultValue, onValueChange);

  const lean = useMotionValue(0);
  const catchUp = useMotionValue(0);
  const catchUpAnim = useRef<AnimationPlaybackControls | null>(null);
  const pendingAdvance = useRef<number | null>(null);
  const exits = useRef(new Map<string, { direction: SwipeDirection; vx: number; vy: number }>());

  const [restoring, setRestoring] = useState<SwipeDeckDecision | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const decided = new Set(decisions.map((decision) => decision.id));
  const remaining = items.filter((item) => !decided.has(item.id));
  const top = remaining[0];
  const shown = remaining.slice(0, Math.max(1, visible));
  const last = decisions.at(-1);
  const lastItem = last ? items.find((item) => item.id === last.id) : undefined;

  useLayoutEffect(() => {
    const leaned = pendingAdvance.current;
    if (leaned === null) return;
    pendingAdvance.current = null;
    catchUpAnim.current?.stop();
    catchUp.set(Math.max(catchUp.get() + leaned - 1, -visible));
    lean.set(0);
    if (reduce) catchUp.set(0);
    else catchUpAnim.current = animate(catchUp, 0, SPRING_LAYOUT);
  });

  useEffect(() => () => catchUpAnim.current?.stop(), []);

  const swipe = (direction: SwipeDirection, velocity?: { x: number; y: number }) => {
    if (!top) return;
    exits.current.set(top.id, { direction, vx: velocity?.x ?? 0, vy: velocity?.y ?? 0 });
    pendingAdvance.current = lean.get();
    setRestoring(null);
    setDecisions([...decisions, { id: top.id, direction }]);
    setAnnouncement(t(direction === 'left' ? 'swipedLeft' : 'swipedRight', { label: top.label }));
    onSwipe?.(top, direction);
  };

  const undo = () => {
    if (!last) return;
    exits.current.delete(last.id);
    setRestoring(last);
    setDecisions(decisions.slice(0, -1));
    if (lastItem) {
      setAnnouncement(t('restored', { label: lastItem.label }));
      onUndo?.(lastItem, last.direction);
    }
  };

  const position = decisions.length + 1;

  return (
    <section aria-label={ariaLabel ?? t('label')} className={cn('w-full max-w-60', className)}>
      <div style={{ paddingBottom: poseY(Math.max(1, visible) - 1) }}>
        <div className="relative isolate aspect-[3/4] w-full">
          <div className="absolute inset-0 grid place-items-center rounded-2xl border border-border border-dashed p-6 text-center text-muted-foreground text-sm">
            {empty ?? t('empty')}
          </div>
          <AnimatePresence initial={false}>
            {shown.map((item, depth) => (
              <DeckCard
                key={item.id}
                id={item.id}
                depth={depth}
                count={shown.length}
                threshold={threshold}
                lean={lean}
                catchUp={catchUp}
                reduce={reduce}
                fadeIn={ready}
                enterFrom={restoring?.id === item.id ? restoring.direction : undefined}
                exits={exits}
                onRelease={swipe}
                label={
                  depth === 0 ? t('card', { index: position, count: items.length }) : undefined
                }
                leftLabel={t('left')}
                rightLabel={t('right')}
                className={cardClassName}
              >
                {renderCard(item)}
              </DeckCard>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {controls ? (
        <div className="mt-5 flex items-center justify-center gap-3">
          <DeckButton
            label={t('left')}
            disabled={!top}
            reduce={reduce}
            onClick={() => swipe('left')}
            className="size-12 hover:text-destructive"
          >
            {leftIcon ?? <X className="size-5" />}
          </DeckButton>
          <DeckButton
            label={t('undo')}
            disabled={!last}
            reduce={reduce}
            onClick={undo}
            className="size-9 hover:text-foreground"
          >
            <RotateCcw className="size-4" />
          </DeckButton>
          <DeckButton
            label={t('right')}
            disabled={!top}
            reduce={reduce}
            onClick={() => swipe('right')}
            className="size-12 hover:text-success"
          >
            {rightIcon ?? <Heart className="size-5" />}
          </DeckButton>
        </div>
      ) : null}

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </section>
  );
}

function DeckButton({
  label,
  disabled,
  reduce,
  onClick,
  className,
  children,
}: {
  label: string;
  disabled: boolean;
  reduce: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tooltip content={label} side="bottom">
      <motion.button
        type="button"
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
        whileTap={reduce || disabled ? undefined : { scale: 0.92 }}
        transition={SPRING_PRESS}
        className={cn(
          'grid place-items-center rounded-full border border-border bg-background text-muted-foreground outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40',
          className,
        )}
      >
        {children}
      </motion.button>
    </Tooltip>
  );
}

function DeckCard({
  id,
  depth,
  count,
  threshold,
  lean,
  catchUp,
  reduce,
  fadeIn,
  enterFrom,
  exits,
  onRelease,
  label,
  leftLabel,
  rightLabel,
  className,
  children,
}: {
  id: string;
  depth: number;
  count: number;
  threshold: number;
  lean: MotionValue<number>;
  catchUp: MotionValue<number>;
  reduce: boolean;
  fadeIn: boolean;
  enterFrom: SwipeDirection | undefined;
  exits: { current: Map<string, { direction: SwipeDirection; vx: number; vy: number }> };
  onRelease: (direction: SwipeDirection, velocity: { x: number; y: number }) => void;
  label: string | undefined;
  leftLabel: string;
  rightLabel: string;
  className?: string;
  children: ReactNode;
}) {
  const [isPresent, safeToRemove] = usePresence();
  const frame = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(1);
  const slot = useMotionValue(depth);
  const running = useRef<AnimationPlaybackControls[]>([]);
  const leaving = useRef(false);
  const grab = useRef(1);
  const isTop = depth === 0 && isPresent;
  const active = useRef(isTop);

  const effective = useTransform(() => Math.max(0, slot.get() - lean.get() - catchUp.get()));
  const scale = useTransform(() => poseScale(effective.get()));
  const offsetY = useTransform(() => poseY(effective.get()));
  const tilt = useTransform(() =>
    reduce
      ? 0
      : Math.max(-MAX_ROTATE, Math.min(MAX_ROTATE, x.get() * ROTATE_PER_PX * grab.current)),
  );
  const rotate = useSpring(tilt, WOBBLE);
  const xVelocity = useVelocity(x);
  const shear = useTransform(() => {
    if (reduce) return 0;
    const pull = Math.max(-1, Math.min(1, xVelocity.get() / SHEAR_SPEED));
    return -pull * MAX_SHEAR * grab.current;
  });
  const skewX = useSpring(shear, WOBBLE);
  const liftY = useTransform(y, (value) => (reduce ? value : rubber(value)));
  const rightStamp = useTransform(x, [threshold * 0.25, threshold], [0, 1]);
  const leftStamp = useTransform(x, [-threshold, -threshold * 0.25], [1, 0]);

  const stop = () => {
    for (const animation of running.current) animation.stop();
    running.current = [];
  };

  useMotionValueEvent(x, 'change', (latest) => {
    if (active.current) lean.set(Math.min(1, Math.abs(latest) / threshold));
  });

  useLayoutEffect(() => {
    const was = active.current;
    active.current = isTop;
    if (isTop && !was) lean.set(Math.min(1, Math.abs(x.get()) / threshold));
    slot.set(isPresent ? depth : FROZEN);
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: mount only; later prop changes are not entrances.
  useLayoutEffect(() => {
    const width = frame.current?.offsetWidth ?? 0;
    if (enterFrom && !reduce) {
      x.set((enterFrom === 'right' ? 1 : -1) * width * OFFSCREEN);
      opacity.set(0);
      if (depth === 0) lean.set(1);
      running.current = [
        animate(x, 0, SPRING_BACK),
        animate(opacity, 1, { duration: EXIT_DURATION, ease: EASE_OUT }),
      ];
    } else if (enterFrom || fadeIn) {
      opacity.set(0);
      running.current = [animate(opacity, 1, { duration: 0.2, ease: EASE_OUT })];
    }
    return stop;
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: presence is the only trigger; the other values are read at that moment.
  useEffect(() => {
    if (isPresent) {
      if (!leaving.current) return;
      leaving.current = false;
      stop();
      running.current = [
        animate(x, 0, SPRING_BACK),
        animate(y, 0, SPRING_BACK),
        animate(opacity, 1, { duration: 0.2, ease: EASE_OUT }),
      ];
      return;
    }
    leaving.current = true;
    stop();
    const exit = exits.current.get(id);
    if (!exit || reduce) {
      const fade = animate(opacity, 0, { duration: 0.15, ease: EASE_OUT });
      running.current = [fade];
      fade.then(() => safeToRemove());
      return;
    }
    const width = frame.current?.offsetWidth ?? 300;
    const sign = exit.direction === 'right' ? 1 : -1;
    const fade = animate(opacity, [1, 1, 0], { duration: EXIT_DURATION, times: [0, 0.5, 1] });
    running.current = [
      animate(x, sign * width * OFFSCREEN * 1.5, { ...FLING, velocity: exit.vx || sign * 900 }),
      animate(y, y.get() + (exit.vy ? exit.vy * 0.12 : -width * 0.08), {
        ...FLING,
        velocity: exit.vy,
      }),
      fade,
    ];
    fade.then(() => {
      stop();
      safeToRemove();
    });
  }, [isPresent]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    grab.current = event.clientY < rect.top + rect.height / 2 ? 1 : -1;
  };

  const onDragEnd = (_event: unknown, info: PanInfo) => {
    const dx = x.get();
    const vx = info.velocity.x;
    const direction: SwipeDirection | null =
      dx > threshold || (vx > FLICK_VELOCITY && dx > FLICK_DISTANCE)
        ? 'right'
        : dx < -threshold || (vx < -FLICK_VELOCITY && dx < -FLICK_DISTANCE)
          ? 'left'
          : null;
    if (direction) {
      onRelease(direction, info.velocity);
      return;
    }
    if (reduce) {
      x.set(0);
      y.set(0);
      return;
    }
    running.current = [
      animate(x, 0, { ...SPRING_BACK, velocity: vx }),
      animate(y, 0, { ...SPRING_BACK, velocity: info.velocity.y }),
    ];
  };

  return (
    <motion.div
      aria-hidden={isTop ? undefined : true}
      inert={!isTop}
      className="absolute inset-0 origin-bottom"
      style={{ scale, y: offsetY, zIndex: isPresent ? count - depth : count + 1 }}
    >
      <motion.div
        ref={frame}
        role="group"
        aria-label={label}
        drag={isTop}
        dragMomentum={false}
        _dragX={x}
        _dragY={y}
        onPointerDown={isTop ? onPointerDown : undefined}
        onDragStart={stop}
        onDragEnd={onDragEnd}
        style={{ x, y: liftY, rotate, skewX, opacity }}
        className={cn(
          'relative size-full overflow-hidden rounded-2xl border border-border bg-card',
          isTop && cn('cursor-grab touch-none active:cursor-grabbing', TOUCH_GESTURE_CLASS),
          className,
        )}
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ opacity: rightStamp }}
          className="pointer-events-none absolute top-4 left-4 -rotate-12 rounded-full border-2 border-success bg-background/90 px-2.5 py-0.5 font-semibold text-xs text-success uppercase tracking-wide"
        >
          {rightLabel}
        </motion.span>
        <motion.span
          aria-hidden="true"
          style={{ opacity: leftStamp }}
          className="pointer-events-none absolute top-4 right-4 rotate-12 rounded-full border-2 border-destructive bg-background/90 px-2.5 py-0.5 font-semibold text-destructive text-xs uppercase tracking-wide"
        >
          {leftLabel}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
