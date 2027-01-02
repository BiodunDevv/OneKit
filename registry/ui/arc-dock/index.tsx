'use client';
import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  Fragment,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { useDismiss } from '@/registry/lib/use-dismiss';
import { useHoverCapable } from '@/registry/lib/use-hover-capable';
import { TABS, TOOLS, third } from './geometry';
import { Icon } from './icons';
import { machine } from './motion';
import { styles } from './styles';
import { Surface } from './surface';

export const arcDockMessages = {
  dock: 'Dock',
  create: 'Create',
  close: 'Close',
  discover: 'Discover',
  layers: 'Layers',
  messages: 'Messages',
  studio: 'Studio',
  draft: 'Draft',
  capture: 'Capture',
  voice: 'Voice',
};
export type ArcDockAction = {
  id: string;
  label: string;
  icon: ReactNode;
};
export type ArcDockItem = {
  id: string;
  label: string;
  icon: ReactNode;
  href?: string;
};

export type ArcDockItems = readonly [ArcDockItem, ArcDockItem, ArcDockItem, ArcDockItem];
export type ArcDockActions = readonly [ArcDockAction, ArcDockAction, ArcDockAction];

export type ArcDockProps = {
  items?: ArcDockItems;
  actions?: ArcDockActions;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  renderLink?: (props: ComponentPropsWithRef<'a'>) => ReactElement;
  onAction?: (action: string) => void;
  labels?: Partial<typeof arcDockMessages>;
  className?: string;
};

function along(e: KeyboardEvent<HTMLElement>, row: string) {
  const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!delta) return;
  const nav = e.currentTarget.closest('nav') as HTMLElement;
  const buttons = Array.from(nav.querySelectorAll<HTMLElement>(row));
  e.preventDefault();
  buttons[(buttons.indexOf(e.currentTarget) + delta + buttons.length) % buttons.length]!.focus();
}

function validSlots(slots: readonly ArcDockAction[] | undefined, size: number) {
  if (slots === undefined) return true;
  return (
    Array.isArray(slots) &&
    slots.length === size &&
    Array.from(slots).every(
      (slot) =>
        typeof slot?.id === 'string' &&
        slot.id.trim() &&
        typeof slot.label === 'string' &&
        slot.label.trim() &&
        slot.icon != null,
    ) &&
    new Set(slots.map((slot) => slot.id)).size === size
  );
}

export function ArcDock(props: ArcDockProps) {
  const { items, actions } = props;
  if (!validSlots(items, TABS.length) || !validSlots(actions, TOOLS.length)) return null;
  return <Dock {...props} />;
}

function Dock({
  items,
  actions,
  value,
  defaultValue,
  onChange,
  renderLink,
  onAction,
  labels,
  className,
}: ArcDockProps) {
  const layout = JSON.stringify([
    !!renderLink,
    items?.map((item) => [item.id, !!item.href]),
    actions?.map((action) => action.id),
  ]);
  const pages = items ?? TABS;
  const [selected, setSelected] = useState(defaultValue ?? pages[0].id);
  const current = pages.findIndex((item) => item.id === (value ?? selected));
  if (current < 0 && value === undefined) setSelected(pages[0].id);
  const focused = useRef<HTMLElement | null>(null);
  const pressed = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const dock = useRef<HTMLElement>(null);
  const plus = useRef<HTMLButtonElement>(null);
  const tools = useRef<HTMLFieldSetElement>(null);
  const previous = useRef<{
    layout: string;
    current: number;
    open: boolean;
    reduced: boolean;
  } | null>(null);
  const works = useRef<ReturnType<typeof machine> | null>(null);
  const preference = useReducedMotion();
  const [reduced, setReduced] = useState(!!preference);
  const hover = useHoverCapable();
  const group = useId();
  const t = useMessages('arcDock', arcDockMessages, labels);
  function close() {
    if (tools.current?.contains(document.activeElement))
      plus.current?.focus({ preventScroll: true });
    works.current?.point(-1);
    works.current?.press(false);
    setOpen(false);
  }
  useDismiss(open, close, dock, { focusOutside: true });
  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    update();
    return () => media.removeEventListener('change', update);
  }, []);
  useLayoutEffect(() => {
    return () => {
      works.current?.free();
      works.current = null;
      previous.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    const last = previous.current;
    const rebind = layout !== last?.layout;
    if (rebind) {
      works.current?.free();
      const bar = dock.current as HTMLElement;
      works.current = machine(bar, open);
      const target = focused.current;
      if (target && document.activeElement === document.body) {
        const replacement = Array.from(bar.querySelectorAll<HTMLElement>('[data-tab]')).find(
          (page) => page.dataset.tab === target.dataset.tab,
        );
        (replacement ?? plus.current)?.focus({ preventScroll: true });
      }
    }
    if (rebind || last.current !== current || last.reduced !== reduced)
      works.current?.choose(current, rebind || reduced);
    if (rebind || last.open !== open || last.reduced !== reduced)
      works.current?.open(open, reduced);
    previous.current = { layout, current, open, reduced };
  }, [layout, current, open, reduced]);
  function tab(index: number) {
    const preset = TABS[index]!.id;
    const item = items?.[index];
    const id = item?.id ?? preset;
    const shared = {
      className: 'arc-tile',
      'data-tab': id,
      'aria-label': item?.label ?? t(preset),
      'aria-current': index === current ? ('page' as const) : undefined,
      onPointerDown: () => works.current?.hold(index, true),
      onPointerUp: () => works.current?.hold(index, false),
      onPointerLeave: () => works.current?.hold(index, false),
      onPointerCancel: () => works.current?.hold(index, false),
      onKeyDown: (e: KeyboardEvent<HTMLElement>) => along(e, '[data-tab]'),
      onClick: (e: MouseEvent) => {
        if (item?.href && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0))
          return;
        if (open) close();
        if (value === undefined) setSelected(id);
        if (e.detail && !reduced) works.current?.touch(index);
        onChange?.(id);
      },
      children: (
        <>
          <span className="arc-light" aria-hidden="true">
            <i />
          </span>
          {item ? (
            <span className="arc-custom" aria-hidden="true">
              {item.icon}
            </span>
          ) : (
            <Icon id={preset} selected={index === current} />
          )}
        </>
      ),
    };
    if (!item?.href) return <button key={id} type="button" {...shared} />;
    const link = { ...shared, href: item.href };
    return <Fragment key={id}>{renderLink ? renderLink(link) : <a {...link} />}</Fragment>;
  }
  return (
    <div className={cn('arc', className)}>
      <style>{styles}</style>
      <nav
        className="arc-dock"
        ref={dock}
        aria-label={t('dock')}
        onFocusCapture={(e) => {
          focused.current = e.target;
        }}
        onBlurCapture={() => {
          focused.current = null;
        }}
        onKeyDownCapture={() => {
          pressed.current = null;
        }}
        onPointerMove={(e) => {
          if (hover && e.pointerType === 'mouse')
            works.current?.look({ x: e.clientX, y: e.clientY });
        }}
        onPointerLeave={() => works.current?.look(null)}
      >
        <Surface />
        <div className="arc-side">{[0, 1].map(tab)}</div>
        <button
          type="button"
          ref={plus}
          data-part="action"
          className="arc-plus"
          aria-expanded={open}
          aria-controls={group}
          aria-label={t(open ? 'close' : 'create')}
          onClick={() => (open ? close() : setOpen(true))}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5.4V18.6M5.4 12H18.6" />
          </svg>
        </button>
        <fieldset
          id={group}
          ref={tools}
          aria-label={t('create')}
          aria-hidden={!open}
          inert={!open}
          className="arc-tools"
        >
          {TOOLS.map(({ id, at }, i) => (
            <Fragment key={actions?.[i]?.id ?? id}>
              <button
                type="button"
                className="arc-tool"
                data-tool={actions?.[i]?.id ?? id}
                aria-label={actions?.[i]?.label ?? t(id)}
                style={{ clipPath: third(at) }}
                disabled={!open}
                onPointerEnter={(e) => {
                  if (hover && e.pointerType === 'mouse') works.current?.point(i);
                }}
                onPointerLeave={() => {
                  works.current?.point(-1);
                  works.current?.press(false);
                }}
                onPointerDown={(e) => {
                  const tool = works.current?.toolAt({ x: e.clientX, y: e.clientY }, i) ?? i;
                  pressed.current = tool;
                  works.current?.point(tool);
                  works.current?.press(true);
                }}
                onPointerCancel={() => {
                  pressed.current = null;
                  works.current?.point(-1);
                  works.current?.press(false);
                }}
                onFocus={() => {
                  if (pressed.current === null) works.current?.point(i, true);
                }}
                onBlur={() => works.current?.point(-1)}
                onClick={() => {
                  const tool = pressed.current ?? i;
                  pressed.current = null;
                  close();
                  onAction?.(actions?.[tool]?.id ?? TOOLS[tool]!.id);
                }}
                onKeyDown={(e) => along(e, '[data-tool]')}
              />
              <span data-rider="" aria-hidden="true">
                {actions ? (
                  <span className="arc-custom">{actions[i]?.icon}</span>
                ) : (
                  <Icon id={id} />
                )}
              </span>
            </Fragment>
          ))}
        </fieldset>
        <div className="arc-side">{[2, 3].map(tab)}</div>
      </nav>
    </div>
  );
}
