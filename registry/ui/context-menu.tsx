'use client';

import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { EASE_OUT, SPRING_PANEL } from '@/registry/lib/ease';
import { useMessages } from '@/registry/lib/i18n';
import { assignRef } from '@/registry/lib/merge-refs';
import { PresenceGate, type PresenceGateRenderProps } from '@/registry/lib/presence-gate';
import { holdSelection, TOUCH_GESTURE_CONTENT_CLASS } from '@/registry/lib/touch';
import { useChild } from '@/registry/lib/use-child';
import { type DismissReason, useDismiss } from '@/registry/lib/use-dismiss';
import { MENU_ITEM_CLASS, MenuItemHighlight } from '@/registry/ui/menu/menu-item-highlight';
import { enabledItems, useMenuNavigation } from '@/registry/ui/menu/use-menu-navigation';

type OpenModality = 'pointer' | 'keyboard' | 'touch';
type MenuPoint = { x: number; y: number };

const VIEWPORT_PADDING = 8;
const LONG_PRESS_DELAY = 520;
const LONG_PRESS_TOLERANCE = 10;
const MORPH_DURATION = 0.3;
const EXIT_DURATION = 0.2;

type TriggerElementProps = React.HTMLAttributes<HTMLElement> & {
  ref?: Ref<HTMLElement>;
};

export const contextMenuMessages = {
  label: 'Context menu',
};

export type ContextMenuMessages = typeof contextMenuMessages;

interface ContextMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  openAt: (point: MenuPoint, modality: OpenModality) => void;
  point: MenuPoint;
  modality: OpenModality;
  menuId: string;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  glide: boolean;
  setGlide: (glide: boolean) => void;
  closeFromKey: () => void;
  reduce: boolean;
  t: (key: keyof ContextMenuMessages) => string;
}

const ContextMenuContext = createContext<ContextMenuContextValue | null>(null);

function useContextMenuContext(component: string) {
  const context = useContext(ContextMenuContext);
  if (!context) {
    throw new Error(`${component} must be used within <ContextMenu>`);
  }
  return context;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function collapsedClip(origin: MenuPoint, size: { width: number; height: number }) {
  const half = 8;
  const top = clamp(origin.y - half, 0, size.height);
  const right = clamp(size.width - origin.x - half, 0, size.width);
  const bottom = clamp(size.height - origin.y - half, 0, size.height);
  const left = clamp(origin.x - half, 0, size.width);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 10px)`;
}

export interface ContextMenuProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  labels?: Partial<ContextMenuMessages>;
  className?: string;
}

export function ContextMenu({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  labels,
  className,
}: ContextMenuProps) {
  const t = useMessages('contextMenu', contextMenuMessages, labels);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [point, setPoint] = useState<MenuPoint>({ x: 0, y: 0 });
  const [modality, setModality] = useState<OpenModality>('pointer');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [glide, setGlide] = useState(true);
  const controlled = controlledOpen !== undefined;
  const open = controlled ? controlledOpen : internalOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();
  const reduce = useReducedMotion() ?? false;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!controlled) setInternalOpen(next);
      onOpenChange?.(next);
      if (!next) setActiveId(null);
    },
    [controlled, onOpenChange],
  );

  const openAt = useCallback(
    (nextPoint: MenuPoint, nextModality: OpenModality) => {
      setPoint(nextPoint);
      setModality(nextModality);
      setGlide(nextModality !== 'keyboard');
      setActiveId(null);
      setOpen(true);
    },
    [setOpen],
  );

  const closeFromKey = useCallback(() => {
    setModality('keyboard');
    setOpen(false);
  }, [setOpen]);

  const dismiss = useCallback(
    (reason: DismissReason) => {
      if (reason === 'escape') {
        closeFromKey();
        triggerRef.current?.focus();
      } else setOpen(false);
    },
    [setOpen, closeFromKey],
  );
  useDismiss(open, dismiss, contentRef);

  useEffect(() => {
    if (!open) return;
    const onWindowChange = () => setOpen(false);
    window.addEventListener('resize', onWindowChange);
    window.addEventListener('scroll', onWindowChange);
    return () => {
      window.removeEventListener('resize', onWindowChange);
      window.removeEventListener('scroll', onWindowChange);
    };
  }, [open, setOpen]);

  const value = useMemo<ContextMenuContextValue>(
    () => ({
      open,
      setOpen,
      openAt,
      point,
      modality,
      menuId,
      triggerRef,
      contentRef,
      activeId,
      setActiveId,
      glide,
      setGlide,
      closeFromKey,
      reduce,
      t,
    }),
    [open, setOpen, openAt, point, modality, menuId, activeId, glide, closeFromKey, reduce, t],
  );

  return (
    <ContextMenuContext.Provider value={value}>
      <div className={cn('contents', className)}>{children}</div>
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuTriggerProps {
  children: ReactElement<TriggerElementProps>;
  disabled?: boolean;
  className?: string;
}

export function ContextMenuTrigger({
  children: given,
  disabled = false,
  className,
}: ContextMenuTriggerProps) {
  const children = useChild(given);
  const context = useContextMenuContext('ContextMenuTrigger');
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchOrigin = useRef<MenuPoint | null>(null);
  const releaseSelection = useRef<(() => void) | null>(null);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    touchOrigin.current = null;
  }, []);

  const endPress = useCallback(() => {
    cancelLongPress();
    releaseSelection.current?.();
    releaseSelection.current = null;
  }, [cancelLongPress]);

  useEffect(() => endPress, [endPress]);

  if (!isValidElement(children)) {
    throw new Error('<ContextMenuTrigger> requires a single React element');
  }

  const childProps = children.props;
  const childRef = children.props.ref;

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    childProps.onPointerDown?.(event);
    const pressToOpen = event.pointerType === 'touch' || event.pointerType === 'pen';
    if (event.defaultPrevented || disabled || !pressToOpen) return;

    releaseSelection.current?.();
    releaseSelection.current = holdSelection(event.currentTarget);

    const origin = { x: event.clientX, y: event.clientY };
    touchOrigin.current = origin;
    longPressTimer.current = setTimeout(() => {
      context.openAt(origin, 'touch');
      longPressTimer.current = null;
      touchOrigin.current = null;
    }, LONG_PRESS_DELAY);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    childProps.onPointerMove?.(event);
    const origin = touchOrigin.current;
    if (
      origin &&
      Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > LONG_PRESS_TOLERANCE
    ) {
      cancelLongPress();
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    childProps.onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;
    if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;

    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    context.openAt(
      { x: rect.left + Math.min(24, rect.width / 2), y: rect.top + rect.height / 2 },
      'keyboard',
    );
  };

  return cloneElement(children, {
    ref: (node: HTMLElement | null) => {
      context.triggerRef.current = node;
      assignRef(childRef, node);
    },
    'aria-controls': context.open ? context.menuId : undefined,
    'aria-haspopup': 'menu',
    'aria-expanded': context.open,
    className: cn(TOUCH_GESTURE_CONTENT_CLASS, childProps.className, className),
    onContextMenu: (event: ReactMouseEvent<HTMLElement>) => {
      childProps.onContextMenu?.(event);
      if (event.defaultPrevented || disabled) return;
      event.preventDefault();
      endPress();
      context.openAt({ x: event.clientX, y: event.clientY }, 'pointer');
    },
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerUp: (event: ReactPointerEvent<HTMLElement>) => {
      childProps.onPointerUp?.(event);
      endPress();
    },
    onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => {
      childProps.onPointerCancel?.(event);
      endPress();
    },
  });
}

export interface ContextMenuContentProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function ContextMenuContent({ children, className, ariaLabel }: ContextMenuContentProps) {
  const context = useContextMenuContext('ContextMenuContent');
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {context.open && (
        <PresenceGate>
          {({ isPresent, gate }) => (
            <ContextMenuPanel
              present={isPresent}
              gate={gate}
              ariaLabel={ariaLabel}
              className={className}
            >
              {children}
            </ContextMenuPanel>
          )}
        </PresenceGate>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ContextMenuPanel({
  children,
  className,
  ariaLabel,
  present,
  gate,
}: ContextMenuContentProps & {
  present: boolean;
  gate: PresenceGateRenderProps['gate'];
}) {
  const context = useContextMenuContext('ContextMenuContent');
  const { point, modality, reduce, contentRef } = context;
  const [position, setPosition] = useState<MenuPoint>(point);
  const [origin, setOrigin] = useState<MenuPoint>({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [morphReady, setMorphReady] = useState(false);
  const navigate = useMenuNavigation();
  const instant = reduce || modality === 'keyboard';

  useLayoutEffect(() => {
    if (!present) return;
    const content = contentRef.current;
    if (!content) return;

    const rect = content.getBoundingClientRect();
    const left = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        Math.max(point.x, VIEWPORT_PADDING),
        window.innerWidth - rect.width - VIEWPORT_PADDING,
      ),
    );
    const top = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        Math.max(point.y, VIEWPORT_PADDING),
        window.innerHeight - rect.height - VIEWPORT_PADDING,
      ),
    );

    setPosition({ x: left, y: top });
    setSize({ width: rect.width, height: rect.height });
    setOrigin({
      x: clamp(point.x - left, 12, Math.max(12, rect.width - 12)),
      y: clamp(point.y - top, 12, Math.max(12, rect.height - 12)),
    });
    setMorphReady(false);

    if (instant) {
      setMorphReady(true);
      return;
    }

    let openFrame = 0;
    const prepareFrame = requestAnimationFrame(() => {
      openFrame = requestAnimationFrame(() => setMorphReady(true));
    });
    return () => {
      cancelAnimationFrame(prepareFrame);
      cancelAnimationFrame(openFrame);
    };
  }, [present, point, instant, contentRef]);

  useEffect(() => {
    if (!present) return;
    const frame = requestAnimationFrame(() => {
      const first = enabledItems(contentRef.current)[0];
      first?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [present, contentRef]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    context.setGlide(false);
    if (event.key === 'Escape') {
      event.preventDefault();
      context.closeFromKey();
      context.triggerRef.current?.focus();
      return;
    }
    if (event.key === 'Tab') {
      context.closeFromKey();
      return;
    }
    navigate(event, contentRef.current);
  };

  const clipHidden = collapsedClip(origin, size);
  const clipShown = 'inset(0px 0px 0px 0px round 12px)';
  const timing = (duration: number) =>
    modality === 'keyboard'
      ? { duration: 0 }
      : reduce
        ? { duration: 0.1, ease: EASE_OUT }
        : { duration, ease: EASE_OUT };

  return (
    <div
      {...gate}
      data-context-menu-portal=""
      style={{ ...gate.style, left: position.x, top: position.y }}
      className="fixed z-[var(--floating-layer,100)] [filter:drop-shadow(0_8px_12px_rgb(0_0_0/0.12))]"
    >
      <motion.div
        ref={contentRef}
        id={context.menuId}
        data-level={context.menuId}
        role="menu"
        aria-label={ariaLabel ?? context.t('label')}
        data-morph-ready={morphReady ? 'true' : 'false'}
        tabIndex={-1}
        initial={false}
        animate={{
          opacity: morphReady ? 1 : 0,
          clipPath: instant || morphReady ? clipShown : clipHidden,
        }}
        exit={{
          opacity: 0,
          clipPath: instant ? clipShown : clipHidden,
          transition: timing(EXIT_DURATION),
        }}
        transition={timing(MORPH_DURATION)}
        onKeyDown={onKeyDown}
        onPointerMove={(event) => {
          if (event.pointerType !== 'touch') context.setGlide(true);
        }}
        onContextMenu={(event) => event.preventDefault()}
        className={cn(
          'min-w-56 overflow-hidden rounded-2xl border border-border bg-background p-2 text-foreground outline-none',
          className,
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

type ContextMenuItemTone = 'default' | 'destructive';

export interface ContextMenuItemProps {
  children: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  tone?: ContextMenuItemTone;
  inset?: boolean;
  className?: string;
  textValue?: string;
}

function ContextMenuItemBase({
  children,
  onSelect,
  disabled = false,
  closeOnSelect = true,
  tone = 'default',
  inset = false,
  className,
  textValue,
  role = 'menuitem',
  ariaChecked,
}: ContextMenuItemProps & {
  role?: 'menuitem' | 'menuitemcheckbox' | 'menuitemradio';
  ariaChecked?: boolean;
}) {
  const context = useContextMenuContext('ContextMenuItem');
  const id = useId();
  const active = context.activeId === id;
  const checkedProps = role === 'menuitem' ? {} : { 'aria-checked': ariaChecked };

  return (
    <button
      type="button"
      id={id}
      role={role}
      {...checkedProps}
      disabled={disabled}
      data-menu-item=""
      data-level={context.menuId}
      data-disabled={disabled ? '' : undefined}
      data-text-value={textValue}
      tabIndex={-1}
      onFocus={() => context.setActiveId(id)}
      onPointerMove={(event) => {
        if (!disabled && event.pointerType !== 'touch') event.currentTarget.focus();
      }}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        if (closeOnSelect) context.setOpen(false);
      }}
      className={cn(
        MENU_ITEM_CLASS,
        'gap-2.5',
        'focus-visible:ring-2 focus-visible:ring-foreground/15',
        'disabled:pointer-events-none disabled:opacity-40',
        inset && 'pl-9',
        tone === 'destructive' ? 'text-destructive' : 'text-foreground',
        className,
      )}
    >
      {active ? (
        <MenuItemHighlight
          layoutId={`${context.menuId}-active`}
          tone={tone}
          reduce={context.reduce}
          instant={!context.glide}
        />
      ) : null}
      {children}
    </button>
  );
}

export function ContextMenuItem(props: ContextMenuItemProps) {
  return <ContextMenuItemBase {...props} />;
}

export interface ContextMenuCheckboxItemProps extends Omit<ContextMenuItemProps, 'onSelect'> {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function ContextMenuCheckboxItem({
  checked,
  onCheckedChange,
  children,
  ...props
}: ContextMenuCheckboxItemProps) {
  const context = useContextMenuContext('ContextMenuCheckboxItem');
  return (
    <ContextMenuItemBase
      {...props}
      role="menuitemcheckbox"
      ariaChecked={checked}
      onSelect={() => onCheckedChange?.(!checked)}
    >
      {children}
      <span
        aria-hidden="true"
        className="ml-auto flex h-4 w-4 shrink-0 items-center justify-center"
      >
        <AnimatePresence initial={false}>
          {checked ? (
            <motion.span
              key="check"
              initial={context.reduce ? false : { opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: context.reduce ? 1 : 0.75 }}
              transition={context.reduce ? { duration: 0.08 } : SPRING_PANEL}
            >
              <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.4} />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </ContextMenuItemBase>
  );
}

interface ContextMenuRadioGroupContextValue {
  value: string;
  onValueChange?: (value: string) => void;
}

const ContextMenuRadioGroupContext = createContext<ContextMenuRadioGroupContextValue | null>(null);

export interface ContextMenuRadioGroupProps {
  value: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
  className?: string;
}

export function ContextMenuRadioGroup({
  value,
  onValueChange,
  children,
  className,
}: ContextMenuRadioGroupProps) {
  const context = useMemo(() => ({ value, onValueChange }), [value, onValueChange]);
  return (
    <ContextMenuRadioGroupContext.Provider value={context}>
      <div className={className}>{children}</div>
    </ContextMenuRadioGroupContext.Provider>
  );
}

export interface ContextMenuRadioItemProps extends Omit<ContextMenuItemProps, 'onSelect'> {
  value: string;
}

export function ContextMenuRadioItem({ value, children, ...props }: ContextMenuRadioItemProps) {
  const group = useContext(ContextMenuRadioGroupContext);
  if (!group) {
    throw new Error('ContextMenuRadioItem must be used within <ContextMenuRadioGroup>');
  }
  const checked = group.value === value;
  return (
    <ContextMenuItemBase
      {...props}
      role="menuitemradio"
      ariaChecked={checked}
      onSelect={() => group.onValueChange?.(value)}
    >
      {children}
      <span
        aria-hidden="true"
        className="ml-auto flex h-4 w-4 shrink-0 items-center justify-center"
      >
        <Check
          aria-hidden="true"
          className={cn('h-3.5 w-3.5 transition-opacity', checked ? 'opacity-100' : 'opacity-0')}
          strokeWidth={2.4}
        />
      </span>
    </ContextMenuItemBase>
  );
}

export interface ContextMenuLabelProps {
  children: ReactNode;
  inset?: boolean;
  className?: string;
}

export function ContextMenuLabel({ children, inset = false, className }: ContextMenuLabelProps) {
  return (
    <div
      className={cn(
        'px-3 pb-1 pt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground',
        inset && 'pl-9',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface ContextMenuSeparatorProps {
  className?: string;
}

export function ContextMenuSeparator({ className }: ContextMenuSeparatorProps) {
  return <hr className={cn('-mx-2 my-1 h-px border-0 bg-border', className)} />;
}

export interface ContextMenuShortcutProps {
  children: ReactNode;
  className?: string;
}

export function ContextMenuShortcut({ children, className }: ContextMenuShortcutProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'ml-auto pl-4 text-[11px] font-medium tracking-wide text-muted-foreground',
        className,
      )}
    >
      {children}
    </span>
  );
}
