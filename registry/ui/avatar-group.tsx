'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, type PointerEvent, useState } from 'react';
import { EASE_OUT, SPRING_LAYOUT, SPRING_PRESS } from '@/lib/ease';
import { useLocale, useMessages } from '@/lib/messages';
import { useHoverCapable } from '@/lib/use-hover-capable';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipProvider } from '@/registry/ui/tooltip';

export interface AvatarGroupMember {
  id: string;
  name: string;
  src?: string;
}

const SIZES = {
  sm: { box: 'size-7 text-[11px]', px: 28 },
  md: { box: 'size-9 text-xs', px: 36 },
  lg: { box: 'size-11 text-sm', px: 44 },
} as const;

type AvatarSize = keyof typeof SIZES;

export const avatarGroupMessages = {
  label: 'Members',
  showFewer: 'Show fewer members',
  showMore: 'Show {count} more members',
};

export type AvatarGroupMessages = typeof avatarGroupMessages;

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters =
    parts.length > 1
      ? `${parts[0]?.[0] ?? ''}${parts.at(-1)?.[0] ?? ''}`
      : (parts[0] ?? '?').slice(0, 2);
  return letters.toUpperCase();
}

export interface AvatarProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  name: string;
  src?: string;
  size?: AvatarSize;
}

export function Avatar({ name, src, size = 'md', className, ...props }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src && failedSrc !== src;
  return (
    <span
      {...props}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-card font-medium text-muted-foreground ring-2 ring-background select-none',
        SIZES[size].box,
        className,
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          draggable={false}
          onError={() => setFailedSrc(src)}
          className="size-full object-cover"
        />
      ) : (
        <>
          <span aria-hidden="true">{initials(name)}</span>
          <span className="sr-only">{name}</span>
        </>
      )}
    </span>
  );
}

export interface AvatarGroupProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  members: AvatarGroupMember[];
  max?: number;
  size?: AvatarSize;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  label?: string;
  labels?: Partial<AvatarGroupMessages>;
}

export function AvatarGroup({
  members,
  max = 4,
  size = 'md',
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  label,
  labels,
  className,
  ...props
}: AvatarGroupProps) {
  const t = useMessages('avatarGroup', avatarGroupMessages, labels);
  const { locale } = useLocale();
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = expanded ?? internalExpanded;
  const [hovered, setHovered] = useState<number | null>(null);

  const limit = Math.max(1, max);
  const overflow = Math.max(0, members.length - limit);
  const visible = isExpanded ? members : members.slice(0, limit);
  const px = SIZES[size].px;
  const overlap = Math.round(px / 5);
  const push = Math.round(overlap * 0.75);
  const parting = !reduce && canHover && hovered !== null;
  const offset = (index: number) =>
    !parting || index === hovered ? 0 : index < (hovered ?? 0) ? -push : push;
  const hoverHandlers = (index: number) => ({
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') setHovered(index);
    },
  });

  const toggle = () => {
    const next = !isExpanded;
    if (expanded === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  return (
    <TooltipProvider skipDelay={400}>
      <div
        {...props}
        onPointerLeave={(event) => {
          props.onPointerLeave?.(event);
          setHovered(null);
        }}
        className={cn('inline-flex items-center', className)}
      >
        <ul aria-label={label ?? t('label')} className="relative flex items-center">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((member, index) => (
              <motion.li
                key={member.id}
                layout={reduce ? false : 'position'}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: reduce ? 1 : 0.6,
                  transition: { duration: 0.14, ease: EASE_OUT },
                }}
                transition={{
                  layout: SPRING_LAYOUT,
                  scale: SPRING_LAYOUT,
                  opacity: { duration: 0.18, ease: EASE_OUT },
                }}
                style={{
                  marginLeft: index === 0 ? 0 : -overlap,
                  zIndex: parting && hovered === index ? visible.length + 1 : index,
                  position: 'relative',
                }}
              >
                <Tooltip content={member.name} side="top">
                  <motion.span
                    className="block rounded-full"
                    {...hoverHandlers(index)}
                    animate={{
                      x: offset(index),
                      y: parting && hovered === index ? -3 : 0,
                      scale: parting && hovered === index ? 1.06 : 1,
                    }}
                    transition={SPRING_LAYOUT}
                  >
                    <Avatar name={member.name} src={member.src} size={size} />
                  </motion.span>
                </Tooltip>
              </motion.li>
            ))}
            {overflow > 0 ? (
              <motion.li
                key="overflow"
                layout={reduce ? false : 'position'}
                transition={{ layout: SPRING_LAYOUT }}
                style={{ marginLeft: -overlap, zIndex: visible.length, position: 'relative' }}
              >
                <motion.span
                  className="block"
                  {...hoverHandlers(visible.length)}
                  animate={{ x: offset(visible.length) }}
                  transition={SPRING_LAYOUT}
                >
                  <motion.button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? t('showFewer') : t('showMore', { count: overflow })}
                    onClick={toggle}
                    whileTap={reduce ? undefined : { scale: 0.92 }}
                    transition={SPRING_PRESS}
                    className={cn(
                      'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted font-medium text-foreground tabular-nums ring-2 ring-background outline-none focus-visible:ring-ring',
                      SIZES[size].box,
                    )}
                  >
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={isExpanded ? 'less' : 'more'}
                        aria-hidden="true"
                        initial={{ opacity: 0, y: reduce ? 0 : isExpanded ? 8 : -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduce ? 0 : isExpanded ? -8 : 8 }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                      >
                        {isExpanded ? '−' : `+${new Intl.NumberFormat(locale).format(overflow)}`}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </motion.span>
              </motion.li>
            ) : null}
          </AnimatePresence>
        </ul>
      </div>
    </TooltipProvider>
  );
}
