'use client';

import { AnimatePresence, motion, type PanInfo, useReducedMotion } from 'motion/react';
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/registry/lib/ease';
import { useMessages } from '@/registry/lib/i18n';
import { useSound } from '@/registry/lib/sound';
import { errorSound } from '@/registry/lib/sounds/error';
import { notifySound } from '@/registry/lib/sounds/notify';
import { popSound } from '@/registry/lib/sounds/pop';
import { successSound } from '@/registry/lib/sounds/success';
import {
  renderContent,
  ToastBody,
  toastShape,
  toastSurface,
} from '@/registry/ui/animated-toast-stack/toast-body';
import { toastStore } from '@/registry/ui/animated-toast-stack/toast-store';
import type {
  AnimatedToast,
  ToastClassNames,
  ToastOffset,
  ToastPosition,
  ToastStatus,
  ToastSwipeDirection,
} from '@/registry/ui/animated-toast-stack/types';
import { useToastTimers } from '@/registry/ui/animated-toast-stack/use-toast-timers';

export { toast } from '@/registry/ui/animated-toast-stack/toast-store';
export type {
  AnimatedToast,
  AnimatedToastAction,
  ToastClassNames,
  ToastContent,
  ToastInput,
  ToastOffset,
  ToastOptions,
  ToastPosition,
  ToastPromiseOptions,
  ToastStatus,
  ToastSwipeDirection,
  UseAnimatedToastStackOptions,
} from '@/registry/ui/animated-toast-stack/types';
export { useAnimatedToastStack } from '@/registry/ui/animated-toast-stack/use-animated-toast-stack';

export const animatedToastStackMessages = {
  dismiss: 'Dismiss toast',
  region: 'Notifications',
};

export type AnimatedToastStackMessages = typeof animatedToastStackMessages;

export interface AnimatedToastStackProps {
  toasts: AnimatedToast[];
  onDismiss?: (id: string) => void;
  duration?: number;
  position?: ToastPosition;
  placement?: 'static' | 'fixed' | 'absolute';
  fixed?: boolean;
  portal?: boolean;
  portalRoot?: Element | null;
  offset?: ToastOffset;
  mobileOffset?: ToastOffset;
  maxVisible?: number;
  expand?: boolean;
  gap?: number;
  closeButton?: boolean;
  richColors?: boolean;
  swipeDirections?: ToastSwipeDirection[];
  hotkey?: string[];
  className?: string;
  classNames?: ToastClassNames;
  icons?: Partial<Record<ToastStatus, ReactNode>>;
  renderToast?: (toast: AnimatedToast) => ReactNode;
  labels?: Partial<AnimatedToastStackMessages>;
  sound?: boolean;
  onPause?: () => void;
  onResume?: () => void;
}

const TUCK = 6;
const SHRINK = 0.05;
const BACK_LAYERS = 2;
const RISE = 8;
const COLLAPSE_DELAY = 120;
const ENTER = { duration: 0.22, ease: EASE_OUT } as const;
const EXIT = { duration: 0.16, ease: EASE_OUT } as const;
const FADE = { duration: 0.12, ease: EASE_OUT } as const;
const SWIPE_DISTANCE = 48;
const SWIPE_SPEED = 500;

const ALIGN_CLASS: Record<ToastPosition, string> = {
  'top-left': 'items-start',
  'top-center': 'items-center',
  'top-right': 'items-end',
  'bottom-left': 'items-start',
  'bottom-center': 'items-center',
  'bottom-right': 'items-end',
};

const EDGE_CLASS = {
  top: 'top-(--toast-m-top) sm:top-(--toast-top)',
  bottom: 'bottom-(--toast-m-bottom) sm:bottom-(--toast-bottom)',
  left: 'left-(--toast-m-left) sm:left-(--toast-left)',
  right: 'right-(--toast-m-right) sm:right-(--toast-right)',
  center: 'left-1/2 -translate-x-1/2',
};

const px = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);

function offsetVars(offset: ToastOffset, mobile: ToastOffset): CSSProperties {
  const sides = ['top', 'right', 'bottom', 'left'] as const;
  const vars: Record<string, string> = {};
  const read = (value: ToastOffset, side: (typeof sides)[number], fallback: number) =>
    typeof value === 'object' ? px(value[side] ?? fallback) : px(value);
  for (const side of sides) {
    vars[`--toast-${side}`] = read(offset, side, 24);
    vars[`--toast-m-${side}`] = read(mobile, side, 16);
  }
  return vars as CSSProperties;
}

const SOUND_RANK: Record<ToastStatus, number> = {
  loading: 0,
  neutral: 1,
  info: 1,
  warning: 1,
  success: 2,
  error: 3,
};

const HOTKEY_NAMES: Record<string, string> = {
  altKey: 'Alt',
  ctrlKey: 'Control',
  metaKey: 'Meta',
  shiftKey: 'Shift',
};
const keyshortcut = (hotkey: string[]) =>
  hotkey.map((key) => HOTKEY_NAMES[key] ?? key.replace(/^Key|^Digit/, '')).join('+');

export function AnimatedToastStack({
  toasts,
  onDismiss,
  duration = 4000,
  position = 'bottom-center',
  placement,
  fixed = false,
  portal,
  portalRoot,
  offset = 24,
  mobileOffset = 16,
  maxVisible = 3,
  expand = false,
  gap = 8,
  closeButton = false,
  richColors = false,
  swipeDirections,
  hotkey = ['altKey', 'KeyT'],
  className,
  classNames,
  icons,
  renderToast,
  labels,
  sound = false,
  onPause,
  onResume,
}: AnimatedToastStackProps) {
  const t = useMessages('animatedToastStack', animatedToastStackMessages, labels);
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const [reading, setReading] = useState(false);
  const playSuccess = useSound(successSound, { enabled: sound });
  const playError = useSound(errorSound, { enabled: sound });
  const playNotify = useSound(notifySound, { enabled: sound });
  const playLoading = useSound(popSound, { enabled: sound, volume: 0.6 });
  const seen = useRef<Map<string, ToastStatus> | null>(null);
  useEffect(() => {
    const previous = seen.current;
    seen.current = new Map(toasts.map((toast) => [toast.id, toast.status ?? 'neutral']));
    if (!previous) return;
    let loudest = -1;
    for (const toast of toasts) {
      const status = toast.status ?? 'neutral';
      const before = previous.get(toast.id);
      if (before === status) continue;
      if (before !== undefined && status === 'loading') continue;
      loudest = Math.max(loudest, SOUND_RANK[status]);
    }
    if (loudest === SOUND_RANK.error) playError();
    else if (loudest === SOUND_RANK.success) playSuccess();
    else if (loudest === SOUND_RANK.info) playNotify();
    else if (loudest === SOUND_RANK.loading) playLoading();
  }, [toasts, playSuccess, playError, playNotify, playLoading]);

  useToastTimers(toasts, {
    duration,
    paused: reading,
    onExpire: (toast) => {
      toast.onAutoClose?.(toast);
      onDismiss?.(toast.id);
    },
  });

  const latest = useRef({ onPause, onResume });
  useLayoutEffect(() => {
    latest.current = { onPause, onResume };
  });
  const started = useRef(false);
  useEffect(() => {
    if (!started.current && !reading) return;
    started.current = true;
    if (reading) latest.current.onPause?.();
    else latest.current.onResume?.();
  }, [reading]);

  const close = useCallback(
    (toast: AnimatedToast) => {
      toast.onDismiss?.(toast);
      onDismiss?.(toast.id);
    },
    [onDismiss],
  );

  const visible = toasts.slice(-Math.max(1, maxVisible));
  const resolvedPlacement = placement ?? (fixed ? 'fixed' : 'static');
  const shouldPortal = portal ?? resolvedPlacement === 'fixed';
  const [y, x] = position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right'];

  useEffect(() => {
    setPortalTarget(shouldPortal ? (portalRoot ?? document.body) : null);
  }, [portalRoot, shouldPortal]);

  const layer = (
    <div
      style={resolvedPlacement === 'static' ? undefined : offsetVars(offset, mobileOffset)}
      className={cn(
        'pointer-events-none flex w-[min(22.5rem,calc(100vw-2rem))] flex-col',
        ALIGN_CLASS[position],
        resolvedPlacement === 'fixed' && 'fixed z-[200]',
        resolvedPlacement === 'absolute' && 'absolute z-20',
        resolvedPlacement !== 'static' && cn(EDGE_CLASS[y], EDGE_CLASS[x]),
        classNames?.root,
        className,
      )}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <p key={toast.id}>
            {renderContent(toast.title)}
            {toast.description ? '. ' : null}
            {renderContent(toast.description)}
          </p>
        ))}
      </div>
      <Stack
        toasts={visible}
        position={position}
        expand={expand}
        gap={gap}
        hotkey={hotkey}
        swipeDirections={swipeDirections}
        onClose={onDismiss ? close : undefined}
        onReadingChange={setReading}
        closeButton={closeButton}
        richColors={richColors}
        classNames={classNames}
        icons={icons}
        renderToast={renderToast}
        labels={{ dismiss: t('dismiss'), region: t('region') }}
      />
    </div>
  );

  if (shouldPortal && !portalTarget) return null;
  if (shouldPortal && portalTarget) return createPortal(layer, portalTarget);
  return layer;
}

export interface ToasterProps
  extends Omit<AnimatedToastStackProps, 'toasts' | 'onDismiss' | 'placement' | 'fixed'> {
  id?: string;
}

export function Toaster({ id, position = 'bottom-center', ...props }: ToasterProps) {
  const all = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
    toastStore.getServerSnapshot,
  );
  const mine = all.filter((toast) => toast.toasterId === id);
  const [edges, setEdges] = useState<ToastPosition[]>([position]);
  const wanted = [position, ...mine.map((toast) => toast.position ?? position)];
  const missing = wanted.filter(
    (edge, index) => !edges.includes(edge) && wanted.indexOf(edge) === index,
  );
  if (missing.length > 0) setEdges([...edges, ...missing]);
  const dismiss = useCallback((toastId: string) => toastStore.dismiss(toastId), []);

  return (
    <>
      {edges.map((edge) => (
        <AnimatedToastStack
          key={edge}
          {...props}
          hotkey={edge === position ? props.hotkey : []}
          position={edge}
          placement="fixed"
          toasts={mine.filter((toast) => (toast.position ?? position) === edge)}
          onDismiss={dismiss}
        />
      ))}
    </>
  );
}

type ExitContext = { ids: Set<string> };

function Stack({
  toasts,
  position,
  expand,
  gap,
  hotkey,
  swipeDirections,
  onClose,
  onReadingChange,
  closeButton,
  richColors,
  classNames,
  icons,
  renderToast,
  labels,
}: {
  toasts: AnimatedToast[];
  position: ToastPosition;
  expand: boolean;
  gap: number;
  hotkey: string[];
  swipeDirections?: ToastSwipeDirection[];
  onClose?: (toast: AnimatedToast) => void;
  onReadingChange: (reading: boolean) => void;
  closeButton: boolean;
  richColors: boolean;
  classNames?: ToastClassNames;
  icons?: Partial<Record<ToastStatus, ReactNode>>;
  renderToast?: (toast: AnimatedToast) => ReactNode;
  labels: { dismiss: string; region: string };
}) {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const fromBottom = position.startsWith('bottom');
  const edge = fromBottom ? 1 : -1;
  const newest = toasts[toasts.length - 1];
  const directions: ToastSwipeDirection[] = swipeDirections ?? [
    'left',
    'right',
    fromBottom ? 'bottom' : 'top',
  ];

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const reading = (hovered || focused || tapped) && toasts.length > 0;
  const open = (expand || reading) && toasts.length > 0;
  const collapseTimer = useRef<number | null>(null);

  useEffect(() => {
    onReadingChange(reading);
  }, [reading, onReadingChange]);
  useEffect(
    () => () => {
      if (collapseTimer.current) window.clearTimeout(collapseTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (toasts.length > 0) return;
    setHovered(false);
    setTapped(false);
  }, [toasts.length]);

  useEffect(() => {
    if (!tapped) return;
    const onDown = (event: PointerEvent) => {
      if (!sectionRef.current?.contains(event.target as Node)) setTapped(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [tapped]);

  const hotkeyId = hotkey.join('+');
  useEffect(() => {
    const keys = hotkeyId ? hotkeyId.split('+') : [];
    if (keys.length === 0) return;
    const onKey = (event: KeyboardEvent) => {
      const pressed = keys.every(
        (key) => (key in event && Boolean(event[key as keyof KeyboardEvent])) || event.code === key,
      );
      if (pressed && sectionRef.current?.tabIndex === 0) sectionRef.current.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [hotkeyId]);

  const known = useRef<Set<string>>(new Set());
  useEffect(() => {
    known.current = new Set(toasts.map((toast) => toast.id));
  }, [toasts]);

  const ids = new Set(toasts.map((toast) => toast.id));
  const shown = open ? [...toasts].reverse() : newest ? [newest] : [];
  const custom = Boolean(renderToast) || newest?.jsx !== undefined;
  const backLayers = open || custom ? 0 : Math.min(toasts.length - 1, BACK_LAYERS);
  const hasToasts = toasts.length > 0;

  return (
    <motion.section
      ref={sectionRef}
      aria-label={hasToasts ? labels.region : undefined}
      aria-keyshortcuts={hasToasts && hotkey.length > 0 ? keyshortcut(hotkey) : undefined}
      tabIndex={hasToasts ? 0 : -1}
      onTap={(event) => {
        const pointer = (event as PointerEvent).pointerType;
        if (pointer !== 'touch' && pointer !== 'pen') return;
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('button')) return;
        setTapped((current) => !current);
      }}
      onPointerOver={(event) => {
        if (event.pointerType === 'touch') return;
        if (collapseTimer.current) window.clearTimeout(collapseTimer.current);
        setHovered(true);
      }}
      onPointerOut={(event) => {
        if (event.pointerType === 'touch') return;
        if (collapseTimer.current) window.clearTimeout(collapseTimer.current);
        collapseTimer.current = window.setTimeout(() => setHovered(false), COLLAPSE_DELAY);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        setHovered(false);
        setTapped(false);
        (document.activeElement as HTMLElement | null)?.blur();
      }}
      className={cn(
        'pointer-events-none relative flex w-full flex-col rounded-[22px] outline-none',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground/20',
        ALIGN_CLASS[position],
      )}
    >
      <ol
        style={{ gap }}
        className={cn(
          'relative flex w-full',
          fromBottom ? 'flex-col-reverse' : 'flex-col',
          ALIGN_CLASS[position],
        )}
      >
        <AnimatePresence initial={false} mode="popLayout" custom={{ ids } satisfies ExitContext}>
          {shown.map((toast, depth) => (
            <Row
              key={toast.id}
              toast={toast}
              depth={depth}
              fresh={!known.current.has(toast.id)}
              backLayers={depth === 0 ? backLayers : 0}
              edge={edge}
              directions={directions}
              onClose={onClose}
              closeButton={closeButton}
              richColors={richColors}
              classNames={classNames}
              icons={icons}
              renderToast={renderToast}
              dismissLabel={labels.dismiss}
              reduce={reduce}
            />
          ))}
        </AnimatePresence>
      </ol>
    </motion.section>
  );
}

function Row({
  ref,
  toast,
  depth,
  fresh,
  backLayers,
  edge,
  directions,
  onClose,
  closeButton,
  richColors,
  classNames,
  icons,
  renderToast,
  dismissLabel,
  reduce,
}: {
  ref?: Ref<HTMLLIElement>;
  toast: AnimatedToast;
  depth: number;
  fresh: boolean;
  backLayers: number;
  edge: 1 | -1;
  directions: ToastSwipeDirection[];
  onClose?: (toast: AnimatedToast) => void;
  closeButton: boolean;
  richColors: boolean;
  classNames?: ToastClassNames;
  icons?: Partial<Record<ToastStatus, ReactNode>>;
  renderToast?: (toast: AnimatedToast) => ReactNode;
  dismissLabel: string;
  reduce: boolean;
}) {
  const [flung, setFlung] = useState<{ x: number; y: number } | null>(null);
  const canSwipe = toast.dismissible !== false && Boolean(onClose);
  const horizontal = directions.includes('left') || directions.includes('right');
  const vertical = directions.includes('top') || directions.includes('bottom');
  const drag = !canSwipe
    ? false
    : horizontal && vertical
      ? true
      : horizontal
        ? 'x'
        : vertical
          ? 'y'
          : false;
  const tucked = { opacity: 0, y: -TUCK * edge, scale: 1 - SHRINK };

  const initial = reduce
    ? { opacity: 0 }
    : fresh && depth === 0
      ? { opacity: 0, y: RISE * edge }
      : depth === 0
        ? tucked
        : // Fanning out: each toast slides out from behind the one in front.
          { opacity: 0, y: RISE * 1.5 * edge, scale: 1 - SHRINK };

  const variants = {
    exit: ({ ids }: ExitContext) => {
      if (reduce) return { opacity: 0, transition: FADE };
      if (flung) return { opacity: 0, ...flung, transition: EXIT };
      if (ids.has(toast.id)) {
        return depth === 0
          ? { ...tucked, transition: EXIT }
          : { opacity: 0, y: RISE * 1.5 * edge, scale: 1 - SHRINK, transition: EXIT };
      }
      return { opacity: 0, y: RISE * edge, transition: EXIT };
    },
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x, y } = info.offset;
    const along = Math.abs(x) >= Math.abs(y);
    const direction: ToastSwipeDirection = along
      ? x < 0
        ? 'left'
        : 'right'
      : y < 0
        ? 'top'
        : 'bottom';
    const distance = along ? Math.abs(x) : Math.abs(y);
    const speed = Math.abs(along ? info.velocity.x : info.velocity.y);
    if (!directions.includes(direction) || (distance < SWIPE_DISTANCE && speed < SWIPE_SPEED))
      return;
    const sign = direction === 'left' || direction === 'top' ? -1 : 1;
    setFlung(along ? { x: sign * 120, y: 0 } : { x: 0, y: sign * 48 });
    onClose?.(toast);
  };

  return (
    <motion.li
      ref={ref}
      layout={reduce ? false : 'position'}
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit="exit"
      variants={variants}
      transition={reduce ? FADE : ENTER}
      drag={drag}
      dragDirectionLock={drag === true}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={{
        left: directions.includes('left') ? 0.4 : 0.04,
        right: directions.includes('right') ? 0.4 : 0.04,
        top: directions.includes('top') ? 0.4 : 0.04,
        bottom: directions.includes('bottom') ? 0.4 : 0.04,
      }}
      onDragEnd={onDragEnd}
      style={{ transformOrigin: edge === 1 ? 'bottom center' : 'top center' }}
      className={cn(
        'pointer-events-auto relative max-w-full',
        drag === true || drag === 'y' ? 'touch-none' : 'touch-pan-y',
        classNames?.item,
      )}
    >
      <AnimatePresence initial={false}>
        {Array.from({ length: backLayers }, (_, index) => {
          const level = backLayers - index;
          return (
            <motion.div
              key={level}
              aria-hidden="true"
              initial={{ opacity: 0, y: 0, scale: 1 }}
              animate={{
                opacity: level === 1 ? 1 : 0.6,
                y: -TUCK * level * edge,
                scale: 1 - SHRINK * level,
              }}
              exit={{ opacity: 0, y: 0, scale: 1, transition: EXIT }}
              transition={reduce ? { duration: 0 } : ENTER}
              style={{ transformOrigin: edge === 1 ? 'top center' : 'bottom center' }}
              className={cn(
                'absolute inset-0',
                toastSurface(toast, toast.richColors ?? richColors),
                toastShape(toast),
              )}
            />
          );
        })}
      </AnimatePresence>
      <div className="relative">
        <ToastBody
          toast={toast}
          onClose={onClose}
          closeButton={closeButton}
          richColors={richColors}
          dismissLabel={dismissLabel}
          classNames={classNames}
          icons={icons}
          renderToast={renderToast}
          reduce={reduce}
        />
      </div>
    </motion.li>
  );
}
