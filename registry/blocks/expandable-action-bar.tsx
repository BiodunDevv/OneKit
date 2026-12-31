'use client';

import { motion, type Transition, useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  type FocusEvent,
  Fragment,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { SPRING_LAYOUT } from '@/registry/lib/ease';
import { useDismiss } from '@/registry/lib/use-dismiss';
import { useHoverGesture } from '@/registry/lib/use-hover-gesture';
import { useTapGesture } from '@/registry/lib/use-tap-gesture';

export type ExpandableActionBarSize = 'sm' | 'md';

export type ExpandableActionBarItem = {
  /** Unique key, matched against `activeId`. */
  id: string;
  /** Text shown beside the icon while expanded. A string also names the button. */
  label: ReactNode;
  /** Icon shown in the button at all times. */
  icon: ReactNode;
  /** Called when the action runs, before the bar's `onAction`. */
  onClick?: () => void;
  /** Dims the button and blocks presses. */
  disabled?: boolean;
  /** Marks the item active and applies `classNames.activeItem`. */
  active?: boolean;
  /** Small count or marker on the corner of the icon. */
  badge?: ReactNode;
  /** Key shown after the label on wider screens. One letter also runs the action while the bar has focus. */
  shortcut?: ReactNode;
  /** Draws a line before this action, to start a new group. */
  separated?: boolean;
};

export type ExpandableActionBarClassNames = {
  /** Classes for the outer wrapper. */
  root?: string;
  /** Classes for the pill that holds the buttons. */
  track?: string;
  /** Classes for every action button. */
  item?: string;
  /** Classes added to the active action button. */
  activeItem?: string;
  /** Classes for the icon wrapper. */
  icon?: string;
  /** Classes for the expanding label. */
  label?: string;
  /** Classes for the badge. */
  badge?: string;
  /** Classes for the shortcut hint. */
  shortcut?: string;
  /** Classes for the line between groups. */
  separator?: string;
};

export interface ExpandableActionBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Actions shown as icon buttons, in order. */
  items: ExpandableActionBarItem[];
  /** Whether labels are shown, for controlled use. */
  expanded?: boolean;
  /** Whether the bar starts expanded when uncontrolled. Default: false */
  defaultExpanded?: boolean;
  /** Called with the new state when the bar expands or collapses. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Id of the item to mark active. Falls back to an item's own `active` flag. */
  activeId?: string;
  /** Called with the item after its own `onClick` when an action runs. */
  onAction?: (item: ExpandableActionBarItem) => void;
  /** Height and spacing of the bar. Default: "md" */
  size?: ExpandableActionBarSize;
  /**
   * Expand when a pointer that hovers rests on the bar. Default true. It also
   * governs the touch equivalent: with no hover to reveal the labels, the
   * first tap expands the bar and runs no action, and the second one acts.
   * Set false to make every tap and click act immediately.
   */
  expandOnHover?: boolean;
  /** Expand when keyboard focus moves into the bar. Default: true */
  expandOnFocus?: boolean;
  /** Wait before collapsing after the pointer or focus leaves, in ms. Default: 90 */
  collapseDelay?: number;
  /** Classes merged onto the root element. */
  className?: string;
  /** Classes for each inner part, keyed by slot. */
  classNames?: ExpandableActionBarClassNames;
  /** Replaces an item's icon, label, badge and shortcut with custom content. */
  renderItem?: (
    item: ExpandableActionBarItem,
    state: { expanded: boolean; active: boolean },
  ) => ReactNode;
}

const LABEL_TRANSITION: Transition = SPRING_LAYOUT;

const HIGHLIGHT_TRANSITION: Transition = { type: 'spring', bounce: 0, duration: 0.25 };

const SIZE_CLASS: Record<ExpandableActionBarSize, string> = {
  sm: 'gap-0.5 p-1 text-xs',
  md: 'p-1.5 text-sm sm:gap-1',
};

const ITEM_SIZE_CLASS: Record<ExpandableActionBarSize, string> = {
  sm: 'h-8 min-w-8 px-2',
  md: 'h-10 min-w-9 px-2.5 sm:min-w-10 sm:px-3',
};

const ICON_SIZE_CLASS: Record<ExpandableActionBarSize, string> = {
  sm: 'size-3.5 [&_svg]:size-3.5',
  md: 'size-4 [&_svg]:size-4',
};

const keyOf = (shortcut: ReactNode) =>
  typeof shortcut === 'string' && shortcut.length === 1 ? shortcut.toLowerCase() : null;

function useControllableExpanded({
  expanded,
  defaultExpanded,
  onExpandedChange,
}: {
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded ?? false);
  const isControlled = expanded !== undefined;
  const value = expanded ?? internalExpanded;

  const setValue = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalExpanded(next);
      onExpandedChange?.(next);
    },
    [isControlled, onExpandedChange],
  );

  return [value, setValue] as const;
}

export function ExpandableActionBar({
  items,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  activeId,
  onAction,
  size = 'md',
  expandOnHover = true,
  expandOnFocus = true,
  collapseDelay = 90,
  className,
  classNames,
  renderItem,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: ExpandableActionBarProps) {
  const reduce = useReducedMotion();
  const layoutId = useId();
  const [isExpanded, setIsExpanded] = useControllableExpanded({
    expanded,
    defaultExpanded,
    onExpandedChange,
  });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tapExpanded, setTapExpanded] = useState(false);
  const collapseTimer = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const labels = useRef(new Map<string, HTMLSpanElement>());
  const tap = useTapGesture<boolean>();
  const hover = useHoverGesture();

  const clearCollapseTimer = useCallback(() => {
    if (collapseTimer.current) window.clearTimeout(collapseTimer.current);
    collapseTimer.current = null;
  }, []);

  const open = useCallback(() => {
    clearCollapseTimer();
    setIsExpanded(true);
  }, [clearCollapseTimer, setIsExpanded]);

  const close = useCallback(() => {
    clearCollapseTimer();
    const timer = window.setTimeout(() => {
      setIsExpanded(false);
      setHoveredId(null);
      setTapExpanded(false);
    }, collapseDelay);
    collapseTimer.current = timer;
  }, [clearCollapseTimer, collapseDelay, setIsExpanded]);

  useEffect(() => clearCollapseTimer, [clearCollapseTimer]);

  const wasExpanded = useRef(isExpanded);
  useEffect(() => {
    if (wasExpanded.current && !isExpanded) setTapExpanded(false);
    wasExpanded.current = isExpanded;
  }, [isExpanded]);

  useDismiss(tapExpanded && isExpanded, close, trackRef, {
    behavior: 'consume',
  });

  const reveal = (label: HTMLElement | null) => {
    const track = trackRef.current;
    const button = label?.closest('button');
    if (!track || !button) return;
    const edge = track.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const by = Math.max(0, box.right + 8 - edge.right) || Math.min(0, box.left - 8 - edge.left);
    if (by) track.scrollBy({ left: by, behavior: reduce ? 'auto' : 'smooth' });
  };

  const runItem = (item: ExpandableActionBarItem) => {
    item.onClick?.();
    onAction?.(item);
  };

  const onRootPointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event);
    if (hover.enter(event) && expandOnHover) open();
  };

  const onRootPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    if (!hover.leave(event)) return;
    setHoveredId(null);
    if (expandOnHover) close();
  };

  const onRootFocus = (event: FocusEvent<HTMLDivElement>) => {
    onFocus?.(event);
    if (expandOnFocus) open();
  };

  const onRootBlur = (event: FocusEvent<HTMLDivElement>) => {
    onBlur?.(event);
    if (!event.currentTarget.contains(event.relatedTarget as Node) && expandOnFocus) {
      close();
    }
  };

  const onRootKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.repeat) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const item = items.find(
      (entry) => !entry.disabled && keyOf(entry.shortcut) === event.key?.toLowerCase(),
    );
    if (!item) return;
    event.preventDefault();
    runItem(item);
  };

  const activeItemId = activeId ?? items.find((item) => item.active)?.id;
  const highlightId = hoveredId ?? activeItemId;

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields.
    <div
      role="group"
      data-slot="expandable-action-bar"
      data-state={isExpanded ? 'expanded' : 'collapsed'}
      {...props}
      onPointerEnter={onRootPointerEnter}
      onPointerLeave={onRootPointerLeave}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
      onKeyDown={onRootKeyDown}
      className={cn('inline-flex max-w-full', classNames?.root, className)}
    >
      <div
        ref={trackRef}
        data-part="panel"
        className={cn(
          'scrollbar-hide relative inline-flex max-w-full items-center overflow-x-auto overflow-y-hidden rounded-full border border-border bg-card shadow-lg',
          SIZE_CLASS[size],
          classNames?.track,
        )}
      >
        {items.map((item, index) => {
          const isActive = item.active || activeId === item.id;
          const isHighlighted = highlightId === item.id;
          const key = keyOf(item.shortcut);

          return (
            <Fragment key={item.id}>
              {item.separated && index > 0 ? (
                <span
                  aria-hidden
                  className={cn(
                    'mx-0.5 h-5 w-px sm:mx-1 shrink-0 bg-border',
                    classNames?.separator,
                  )}
                />
              ) : null}
              <button
                type="button"
                disabled={item.disabled}
                aria-label={typeof item.label === 'string' && !item.badge ? item.label : undefined}
                aria-keyshortcuts={key?.toUpperCase()}
                data-active={isActive || undefined}
                title={
                  !expandOnHover && !isExpanded && typeof item.label === 'string'
                    ? item.label
                    : undefined
                }
                onPointerEnter={(event) => {
                  if (!hover.enter(event)) return;
                  clearCollapseTimer();
                  setHoveredId(item.id);
                }}
                onPointerDown={(event) => tap.start(event, isExpanded)}
                onPointerCancel={tap.drop}
                onKeyDown={tap.drop}
                onClick={() => {
                  const gesture = tap.take();
                  const touched = gesture !== null && gesture.pointerType !== 'mouse';
                  if (touched && expandOnHover && !gesture.state && !tapExpanded) {
                    setTapExpanded(true);
                    open();
                    setHoveredId(item.id);
                    return;
                  }
                  runItem(item);
                  if (touched && tapExpanded) close();
                }}
                className={cn(
                  'relative isolate inline-flex shrink-0 items-center justify-center rounded-full font-medium text-muted-foreground outline-none transition-[color,scale] duration-150 ease-out',
                  'focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40 motion-safe:active:scale-[0.97]',
                  isHighlighted && 'text-foreground',
                  ITEM_SIZE_CLASS[size],
                  classNames?.item,
                  isActive && classNames?.activeItem,
                )}
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId={`${layoutId}-highlight`}
                    layoutDependency={highlightId}
                    className="absolute inset-0 -z-10 rounded-full bg-muted"
                    transition={reduce ? { duration: 0 } : HIGHLIGHT_TRANSITION}
                  />
                ) : null}

                {renderItem ? (
                  renderItem(item, { expanded: isExpanded, active: isActive })
                ) : (
                  <>
                    <span
                      className={cn(
                        'relative inline-flex shrink-0 items-center justify-center',
                        ICON_SIZE_CLASS[size],
                        classNames?.icon,
                      )}
                    >
                      {item.icon}
                      {item.badge ? (
                        <span
                          className={cn(
                            'absolute -top-2 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none tabular-nums text-destructive-foreground ring-2 ring-card',
                            classNames?.badge,
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </span>

                    <motion.span
                      initial={false}
                      ref={(node) => {
                        if (node) labels.current.set(item.id, node);
                        else labels.current.delete(item.id);
                      }}
                      onAnimationComplete={() => {
                        const label = labels.current.get(item.id) ?? null;
                        const focused = label?.closest('button') === document.activeElement;
                        if (isExpanded && (focused || hoveredId === item.id)) reveal(label);
                      }}
                      animate={{ width: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                      transition={reduce ? { duration: 0 } : LABEL_TRANSITION}
                      className="inline-flex items-center overflow-hidden whitespace-nowrap"
                    >
                      <span className={cn('pl-2', item.badge && 'pl-3', classNames?.label)}>
                        {item.label}
                      </span>
                      {item.shortcut ? (
                        <kbd
                          aria-hidden
                          className={cn(
                            'ml-2 hidden h-5 min-w-5 items-center justify-center rounded-md border border-border bg-background px-1 font-sans text-[11px] leading-none text-muted-foreground sm:inline-flex',
                            classNames?.shortcut,
                          )}
                        >
                          {item.shortcut}
                        </kbd>
                      ) : null}
                    </motion.span>
                  </>
                )}
              </button>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function useExpandableActionBar(items: ExpandableActionBarItem[]) {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState(items[0]?.id);

  const activeItem = useMemo(() => items.find((item) => item.id === activeId), [activeId, items]);

  return useMemo(
    () => ({ expanded, setExpanded, activeId, setActiveId, activeItem }),
    [activeId, activeItem, expanded],
  );
}
