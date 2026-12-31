'use client';

import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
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
import { EASE_OUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { PresenceGate } from '@/lib/presence-gate';
import { useScrollLock } from '@/lib/scroll-lock';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { cn } from '@/lib/utils';

export const centerMorphModalMessages = {
  close: 'Close modal',
  dismiss: 'Dismiss modal',
};

export type CenterMorphModalMessages = typeof centerMorphModalMessages;

const CenterMorphModalLabelsContext = createContext<Partial<CenterMorphModalMessages> | undefined>(
  undefined,
);

type CenterMorphModalContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
};

const CenterMorphModalContext = createContext<CenterMorphModalContextValue | null>(null);

function useCenterMorphModalContext(component: string) {
  const context = useContext(CenterMorphModalContext);
  if (!context) {
    throw new Error(`${component} must be used within <CenterMorphModal>`);
  }
  return context;
}

export interface CenterMorphModalProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  labels?: Partial<CenterMorphModalMessages>;
}

export function CenterMorphModal({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  labels,
}: CenterMorphModalProps) {
  const id = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const controlled = controlledOpen !== undefined;
  const open = controlled ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!controlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );

  const value = useMemo<CenterMorphModalContextValue>(
    () => ({
      open,
      setOpen,
      triggerId: `${id}-trigger`,
      contentId: `${id}-content`,
    }),
    [id, open, setOpen],
  );

  return (
    <CenterMorphModalContext.Provider value={value}>
      <CenterMorphModalLabelsContext.Provider value={labels}>
        {children}
      </CenterMorphModalLabelsContext.Provider>
    </CenterMorphModalContext.Provider>
  );
}

export interface CenterMorphModalTriggerProps {
  children: ReactElement;
}

export function CenterMorphModalTrigger({ children }: CenterMorphModalTriggerProps) {
  const context = useCenterMorphModalContext('CenterMorphModalTrigger');
  if (!isValidElement(children)) return children;

  const child = children as ReactElement<Record<string, unknown>>;
  const childOnClick = child.props.onClick as
    | ((event: React.MouseEvent<HTMLElement>) => void)
    | undefined;

  return cloneElement(child, {
    id: context.triggerId,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event);
      if (!event.defaultPrevented) context.setOpen(!context.open);
    },
    'aria-haspopup': 'dialog',
    'aria-expanded': context.open,
    'aria-controls': context.open ? context.contentId : undefined,
  });
}

export interface CenterMorphModalCloseProps {
  children: ReactElement;
}

export function CenterMorphModalClose({ children }: CenterMorphModalCloseProps) {
  const context = useCenterMorphModalContext('CenterMorphModalClose');
  if (!isValidElement(children)) return children;

  const child = children as ReactElement<Record<string, unknown>>;
  const childOnClick = child.props.onClick as
    | ((event: React.MouseEvent<HTMLElement>) => void)
    | undefined;

  return cloneElement(child, {
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event);
      if (!event.defaultPrevented) context.setOpen(false);
    },
  });
}

export interface CenterMorphModalContentProps {
  children: ReactNode;
  ariaLabel: string;
  ariaDescribedBy?: string;
  dismissible?: boolean;
  closeOnBackdrop?: boolean;
  placement?: 'center' | 'bottom-left';
  opening?: 'unfold' | 'grow';
  showCloseButton?: boolean;
  closeButtonLabel?: string;
  className?: string;
  backdropClassName?: string;
}

const CENTER_FOLDED_CLIP = 'inset(48% 48% 48% 48% round 16px)';
const CENTER_OPEN_CLIP = 'inset(0% 0% 0% 0% round 16px)';

const CENTER_UNFOLD_EASE = [0.2, 0, 0.2, 1] as const;
const CENTER_UNFOLD_TRANSITION = {
  duration: 0.43,
  ease: CENTER_UNFOLD_EASE,
} as const;
const CENTER_FOLD_TRANSITION = {
  duration: 0.3,
  ease: CENTER_UNFOLD_EASE,
} as const;

const GROW_OPEN = { duration: 0.4, ease: [0.34, 1.25, 0.64, 1] } as const;
const GROW_CLOSE = { duration: 0.28, ease: [0.22, 1, 0.36, 1] } as const;
const GROW_SCALE = 0.4;

export function CenterMorphModalContent({
  children,
  ariaLabel,
  ariaDescribedBy,
  dismissible = true,
  closeOnBackdrop = true,
  placement = 'center',
  opening = 'unfold',
  showCloseButton = true,
  closeButtonLabel,
  className,
  backdropClassName,
}: CenterMorphModalContentProps) {
  const context = useCenterMorphModalContext('CenterMorphModalContent');
  const t = useMessages(
    'centerMorphModal',
    centerMorphModalMessages,
    useContext(CenterMorphModalLabelsContext),
  );
  const reduce = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const grow = opening === 'grow' && !reduce;
  const slide = placement === 'center' ? { y: 24 } : { x: -40 };
  const away = { opacity: 0, scale: 0.97, filter: 'blur(2px)', ...slide };

  useEffect(() => setMounted(true), []);

  const { open, setOpen } = context;
  const close = useCallback(() => setOpen(false), [setOpen]);
  useFocusTrap(open && mounted, panelRef, {
    onEscape: dismissible ? close : undefined,
  });
  useScrollLock(open);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!grow || !open || !mounted || !panel) return;
    const opener = document.activeElement;
    if (placement !== 'center' || !opener || opener === document.body) {
      panel.style.transformOrigin = placement === 'center' ? '50% 50%' : '0% 100%';
      return;
    }
    const box = panel.getBoundingClientRect();
    const from = opener.getBoundingClientRect();
    const left = box.left + box.width / 2 - panel.offsetWidth / 2;
    const top = box.top + box.height / 2 - panel.offsetHeight / 2;
    panel.style.transformOrigin = `${from.left + from.width / 2 - left}px ${from.top + from.height / 2 - top}px`;
  }, [grow, open, mounted, placement]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {context.open ? (
        <PresenceGate>
          {({ isPresent, gate }) => (
            <>
              <motion.button
                type="button"
                aria-label={t('dismiss')}
                tabIndex={-1}
                disabled={!dismissible || !closeOnBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: reduce ? 0.1 : 0.2, ease: EASE_OUT },
                }}
                {...gate}
                transition={{
                  duration: reduce ? 0.1 : 0.28,
                  ease: EASE_OUT,
                }}
                onClick={() => context.setOpen(false)}
                className={cn(
                  'pointer-events-auto fixed inset-0 z-[100] h-full w-full cursor-default bg-background/10 backdrop-blur-sm',
                  backdropClassName,
                )}
              />

              <div
                inert={!isPresent}
                className={cn(
                  'pointer-events-none fixed inset-4 z-[100] flex overflow-y-auto drop-shadow-2xl',
                  placement === 'center'
                    ? 'items-center justify-center'
                    : 'items-end justify-start',
                )}
              >
                <div
                  className={cn(
                    'flex flex-col',
                    placement === 'center' ? 'w-full items-center py-8' : 'items-start',
                  )}
                >
                  <motion.div
                    ref={panelRef}
                    id={context.contentId}
                    role="dialog"
                    aria-modal="true"
                    aria-label={ariaLabel}
                    aria-describedby={ariaDescribedBy}
                    tabIndex={-1}
                    initial={
                      reduce
                        ? { opacity: 0, clipPath: CENTER_OPEN_CLIP }
                        : grow
                          ? { opacity: 0, scale: GROW_SCALE }
                          : { opacity: 1, clipPath: CENTER_FOLDED_CLIP }
                    }
                    animate={
                      grow ? { opacity: 1, scale: 1 } : { opacity: 1, clipPath: CENTER_OPEN_CLIP }
                    }
                    exit={
                      reduce
                        ? {
                            opacity: 0,
                            clipPath: CENTER_OPEN_CLIP,
                          }
                        : grow
                          ? { opacity: 0, scale: GROW_SCALE, transition: GROW_CLOSE }
                          : {
                              opacity: 1,
                              clipPath: CENTER_FOLDED_CLIP,
                              transition: CENTER_FOLD_TRANSITION,
                            }
                    }
                    {...gate}
                    transition={
                      reduce
                        ? { duration: 0.14, ease: EASE_OUT }
                        : grow
                          ? { ...GROW_OPEN, opacity: { duration: 0.18 } }
                          : CENTER_UNFOLD_TRANSITION
                    }
                    className={cn(
                      'pointer-events-auto relative w-full max-w-[26rem] overflow-hidden rounded-2xl border border-border bg-background',
                      grow ? 'will-change-transform' : 'origin-center will-change-[clip-path]',
                      className,
                    )}
                  >
                    {grow ? (
                      <motion.div
                        initial={away}
                        animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={away}
                        transition={{ ...GROW_CLOSE, duration: 0.4, opacity: { duration: 0.22 } }}
                      >
                        {children}
                      </motion.div>
                    ) : (
                      children
                    )}

                    {showCloseButton ? (
                      <motion.button
                        type="button"
                        aria-label={closeButtonLabel ?? t('close')}
                        onClick={() => context.setOpen(false)}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileTap={reduce ? undefined : { scale: 0.95 }}
                        exit={{
                          opacity: 0,
                          scale: reduce ? 1 : 0.88,
                          transition: { duration: 0.1, ease: EASE_OUT },
                        }}
                        transition={{
                          delay: reduce ? 0 : 0.16,
                          duration: reduce ? 0.12 : 0.2,
                          ease: EASE_OUT,
                        }}
                        className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground/[0.05] text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                    ) : null}
                  </motion.div>
                </div>
              </div>
            </>
          )}
        </PresenceGate>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
