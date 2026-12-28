'use client';

import { AnimatePresence, type HTMLMotionProps, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EASE_OUT, SPRING_PRESS, SPRING_SWAP } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { useHoverCapable } from '@/lib/use-hover-capable';
import { cn } from '@/lib/utils';
import { TextMorph } from '@/registry/ui/text-morph';

export const followButtonMessages = {
  follow: 'Follow',
  following: 'Following',
  unfollow: 'Unfollow',
  followName: 'Follow {name}',
};

export type FollowButtonMessages = typeof followButtonMessages;

export interface FollowButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'children' | 'onChange'> {
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  name?: string;
  labels?: Partial<FollowButtonMessages>;
}

type Phase = 'loading' | 'confirm';
type Face = Phase | 'follow' | 'following' | 'unfollow';

const LOADING_MS = 700;
const CONFIRM_MS = 480;

const EXIT = { duration: 0.12, ease: EASE_OUT } as const;
const DRAW = { duration: 0.26, ease: EASE_OUT, delay: 0.04 } as const;
const SPIN = { duration: 0.8, ease: 'linear', repeat: Number.POSITIVE_INFINITY } as const;

const SWAP = {
  initial: { opacity: 0, scale: 0.6, filter: 'blur(3px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 0.6, filter: 'blur(3px)', transition: EXIT },
};

const GLYPHS = {
  plus: ['M12 5L12 19', 'M5 12L19 12'],
  check: ['M5 12.5L9.5 17', 'M9.5 17L19 7'],
  cross: ['M7 7L17 17', 'M17 7L7 17'],
} as const;

export function FollowButton({
  following: followingProp,
  defaultFollowing = false,
  onFollowingChange,
  name,
  labels,
  className,
  onClick,
  onPointerEnter,
  onPointerLeave,
  ...rest
}: FollowButtonProps) {
  const t = useMessages('FollowButton', followButtonMessages, labels);
  const reduce = Boolean(useReducedMotion());
  const canHover = useHoverCapable();
  const [internal, setInternal] = useState(defaultFollowing);
  const following = followingProp ?? internal;
  const [hovered, setHovered] = useState(false);
  const [armed, setArmed] = useState(true);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [run, setRun] = useState(0);

  const [seen, setSeen] = useState(following);
  if (seen !== following) {
    setSeen(following);
    setPhase(following && !reduce ? 'loading' : null);
    if (following && !reduce) setRun((count) => count + 1);
  }

  useEffect(() => {
    if (run === 0) return;
    const ids = [
      setTimeout(
        () => setPhase((current) => (current === 'loading' ? 'confirm' : current)),
        LOADING_MS,
      ),
      setTimeout(() => setPhase(null), LOADING_MS + CONFIRM_MS),
    ];
    return () => {
      for (const id of ids) clearTimeout(id);
    };
  }, [run]);

  const active = following ? phase : null;
  const face: Face =
    active ?? (following ? (canHover && hovered && armed ? 'unfollow' : 'following') : 'follow');
  const glyph = face === 'follow' ? GLYPHS.plus : face === 'unfollow' ? GLYPHS.cross : GLYPHS.check;
  const stroke = reduce ? { duration: 0 } : SPRING_SWAP;

  return (
    <motion.button
      type="button"
      aria-pressed={following}
      aria-busy={face === 'loading' || undefined}
      aria-label={[
        name ? t('followName', { name }) : t('follow'),
        face !== 'loading' && face !== 'confirm' && face !== 'follow' && t(face),
      ]
        .filter(Boolean)
        .join(', ')}
      whileTap={reduce ? undefined : { scale: 0.95 }}
      transition={SPRING_PRESS}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        setArmed(true);
        onPointerLeave?.(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const next = !following;
        if (followingProp === undefined) setInternal(next);
        if (next) setArmed(false);
        onFollowingChange?.(next);
      }}
      className={cn(
        'inline-flex h-8 items-center rounded-full border px-2 text-sm font-medium transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
        'disabled:pointer-events-none disabled:opacity-50',
        (face === 'follow' || face === 'loading' || face === 'confirm') &&
          'border-primary bg-primary text-primary-foreground hover:bg-primary/90',
        face === 'following' && 'border-border bg-transparent text-foreground',
        face === 'unfollow' && 'border-destructive/40 bg-destructive/5 text-destructive',
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="relative inline-flex size-4 shrink-0">
        <AnimatePresence initial={false}>
          {face === 'loading' ? (
            <motion.span
              key="spinner"
              className="absolute inset-0 inline-flex"
              {...SWAP}
              transition={SPRING_SWAP}
            >
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                className="size-4"
                animate={{ rotate: 360 }}
                transition={SPIN}
              >
                <circle cx="12" cy="12" r="8" className="opacity-30" />
                <path d="M12 4a8 8 0 0 1 8 8" />
              </motion.svg>
            </motion.span>
          ) : (
            <motion.span
              key="mark"
              className="absolute inset-0 inline-flex"
              {...SWAP}
              transition={SPRING_SWAP}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4"
              >
                {glyph.map((d, index) => (
                  <motion.path
                    key={index === 0 ? 'a' : 'b'}
                    initial={face === 'confirm' && !reduce ? { d, pathLength: 0 } : false}
                    animate={{ d, pathLength: 1 }}
                    transition={{
                      d: stroke,
                      pathLength: { ...DRAW, delay: DRAW.delay + index * 0.08 },
                    }}
                  />
                ))}
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span aria-hidden="true">
        <TextMorph>{face === 'loading' || face === 'confirm' ? '' : ` ${t(face)} `}</TextMorph>
      </span>
    </motion.button>
  );
}
