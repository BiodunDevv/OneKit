'use client';

import { Check, Plus, Undo2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { SPRING_LAYOUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';

export const kanbanBoardMessages = {
  region: 'Board',
  instructions:
    'Press Space to pick up a card, use the arrow keys to move it, then press Space to drop it. Escape puts it back.',
  picked: '{card} picked up. {column}, position {position} of {total}.',
  moved: '{card} moved to {column}, position {position} of {total}.',
  dropped: '{card} dropped in {column}, position {position} of {total}.',
  returned: '{card} is back where it was.',
  added: '{card} added to {column}.',
  count: '{count} cards',
  limit: '{count} of {limit} cards',
  over: 'Over the limit',
  add: 'Add a card to {column}',
  name: 'Card name',
  save: 'Add',
  cancel: 'Cancel',
  empty: 'Nothing here yet',
  undo: 'Undo move',
  progress: '{done} of {total} steps done',
};

export type KanbanBoardMessages = typeof kanbanBoardMessages;

export type KanbanTone = 'primary' | 'info' | 'success' | 'warning' | 'destructive' | 'neutral';

export interface KanbanCard {
  id: string;
  title: string;
  tag?: string;
  tone?: KanbanTone;
  due?: string;
  people?: { name: string; src?: string }[];
  steps?: { done: number; total: number };
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  limit?: number;
  tone?: KanbanTone;
  done?: boolean;
}

export interface KanbanBoardProps extends Omit<ComponentPropsWithRef<'section'>, 'onChange'> {
  columns?: KanbanColumn[];
  defaultColumns?: KanbanColumn[];
  onColumnsChange?: (columns: KanbanColumn[]) => void;
  onCardAdd?: (card: KanbanCard, column: string) => void;
  renderCard?: (card: KanbanCard) => ReactNode;
  canAdd?: boolean;
  labels?: Partial<KanbanBoardMessages>;
}

const dots: Record<KanbanTone, string> = {
  primary: 'bg-primary',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  neutral: 'bg-muted-foreground',
};

type Spot = { column: number; index: number };

const find = (columns: KanbanColumn[], id: string): Spot => {
  for (let column = 0; column < columns.length; column += 1) {
    const index = columns[column]?.cards.findIndex((card) => card.id === id) ?? -1;
    if (index >= 0) return { column, index };
  }
  return { column: -1, index: -1 };
};

function place(columns: KanbanColumn[], id: string, to: Spot) {
  const from = find(columns, id);
  const card = columns[from.column]?.cards[from.index];
  if (!card || (from.column === to.column && from.index === to.index)) return columns;
  return columns.map((column, at) => {
    if (at !== from.column && at !== to.column) return column;
    const cards = column.cards.filter((one) => one.id !== id);
    if (at === to.column) cards.splice(Math.min(to.index, cards.length), 0, card);
    return { ...column, cards };
  });
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

function Face({ card, done, progress }: { card: KanbanCard; done?: boolean; progress: string }) {
  return (
    <>
      {card.tag ? (
        <span className="mb-1.5 flex items-center gap-1.5 text-muted-foreground text-xs">
          <span
            aria-hidden="true"
            className={cn('size-1.5 rounded-full', dots[card.tone ?? 'neutral'])}
          />
          {card.tag}
        </span>
      ) : null}
      <span
        className={cn(
          'block text-pretty font-medium text-sm leading-snug',
          done && 'text-muted-foreground',
        )}
      >
        {card.title}
      </span>
      {card.steps ? (
        <span className="mt-2.5 flex items-center gap-2 text-muted-foreground text-xs tabular-nums">
          <span aria-hidden="true" className="flex h-1 flex-1 gap-0.5">
            {Array.from({ length: card.steps.total }, (_, step) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: Steps have no other name.
                key={step}
                className={cn(
                  'flex-1 rounded-full transition-colors duration-300',
                  step < (card.steps?.done ?? 0) ? 'bg-primary' : 'bg-input',
                )}
              />
            ))}
          </span>
          <span className="sr-only">{progress}</span>
          <span aria-hidden="true">
            {card.steps.done}/{card.steps.total}
          </span>
        </span>
      ) : null}
      {card.people?.length || card.due ? (
        <span className="mt-2.5 flex min-h-6 items-center justify-between gap-2">
          <span className="-space-x-1.5 flex">
            {card.people?.map((person) => (
              <span
                key={person.name}
                className="grid size-6 place-items-center overflow-hidden rounded-full border-2 border-card bg-secondary font-semibold text-[0.5625rem] text-secondary-foreground"
              >
                {person.src ? (
                  <img
                    src={person.src}
                    alt={person.name}
                    draggable={false}
                    className="size-full object-cover"
                  />
                ) : (
                  <>
                    <span aria-hidden="true">{initials(person.name)}</span>
                    <span className="sr-only">{person.name}</span>
                  </>
                )}
              </span>
            ))}
          </span>
          {card.due ? (
            <span className="text-muted-foreground text-xs tabular-nums">{card.due}</span>
          ) : null}
        </span>
      ) : null}
    </>
  );
}

export function KanbanBoard({
  columns: given,
  defaultColumns = [],
  onColumnsChange,
  onCardAdd,
  renderCard,
  canAdd = true,
  labels,
  className,
  ...props
}: KanbanBoardProps) {
  const t = useMessages('kanbanBoard', kanbanBoardMessages, labels);
  const still = useReducedMotion() ?? false;
  const [own, setOwn] = useState(defaultColumns);
  const settled = given ?? own;
  const [draft, setDraft] = useState<KanbanColumn[] | null>(null);
  const columns = draft ?? settled;
  const [held, setHeld] = useState<{ id: string; by: 'pointer' | 'keys' } | null>(null);
  const [said, setSaid] = useState('');
  const [before, setBefore] = useState<{ columns: KanbanColumn[]; after: KanbanColumn[] } | null>(
    null,
  );
  const [adding, setAdding] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const grip = useRef<{
    id: string;
    pointer: number;
    x: number;
    y: number;
    dx: number;
    dy: number;
    width: number;
    lean: number;
    last: number;
    timer?: ReturnType<typeof setTimeout>;
  } | null>(null);
  const live = useRef({ columns, settled, held });
  live.current = { columns, settled, held };
  const help = useId();

  const cardAt = (id: string) => root.current?.querySelector<HTMLElement>(`[data-card="${id}"]`);

  const say = (key: 'picked' | 'moved' | 'dropped', board: KanbanColumn[], id: string) => {
    const spot = find(board, id);
    const column = board[spot.column];
    if (!column) return;
    setSaid(
      t(key, {
        card: column.cards[spot.index]?.title ?? '',
        column: column.title,
        position: spot.index + 1,
        total: column.cards.length,
      }),
    );
  };

  const keep = (next: KanbanColumn[]) => {
    if (given === undefined) setOwn(next);
    onColumnsChange?.(next);
  };

  const drop = (id: string) => {
    const { columns: now, settled: was } = live.current;
    setHeld(null);
    setDraft(null);
    say('dropped', now, id);
    if (now === was) return;
    keep(now);
    setBefore({ columns: was, after: now });
  };

  const giveBack = (id: string) => {
    const { settled: was } = live.current;
    const spot = find(was, id);
    setHeld(null);
    setDraft(null);
    setSaid(t('returned', { card: was[spot.column]?.cards[spot.index]?.title ?? '' }));
  };

  const move = (id: string, to: Spot) => {
    const now = live.current.columns;
    const next = place(now, id, to);
    if (next === now) return;
    live.current.columns = next;
    setDraft(next);
    say('moved', next, id);
  };

  const follow = (x: number, y: number) => {
    const hold = grip.current;
    if (!hold || !ghost.current) return;
    const speed = x - hold.last;
    hold.last = x;
    hold.lean = Math.max(-5, Math.min(5, hold.lean * 0.8 + speed * 0.25));
    const turn = still ? 0 : hold.lean;
    ghost.current.style.transform = `translate3d(${x - hold.dx}px, ${y - hold.dy}px, 0) rotate(${turn}deg)`;
  };

  const seek = (x: number, y: number) => {
    const hold = grip.current;
    if (!hold || !root.current) return;
    const lists = [...root.current.querySelectorAll<HTMLElement>('[data-column]')];
    const within = lists.map((list) => list.getBoundingClientRect());
    let column = within.findIndex((box) => x >= box.left && x <= box.right);
    if (column < 0) {
      const gaps = within.map((box) => Math.min(Math.abs(x - box.left), Math.abs(x - box.right)));
      column = gaps.indexOf(Math.min(...gaps));
    }
    const stacked = within.length > 1 && within[0]?.left === within[1]?.left;
    if (stacked) {
      const gaps = within.map((box) =>
        y < box.top ? box.top - y : y > box.bottom ? y - box.bottom : 0,
      );
      column = gaps.indexOf(Math.min(...gaps));
    }
    const cards = [...(lists[column]?.querySelectorAll<HTMLElement>('[data-card]') ?? [])].filter(
      (card) => card.dataset.card !== hold.id,
    );
    const middle = y - hold.dy + (ghost.current?.offsetHeight ?? 0) / 2;
    let index = 0;
    let top = lists[column]?.getBoundingClientRect().top ?? 0;
    for (const card of cards) {
      const rest =
        (lists[column]?.getBoundingClientRect().top ?? 0) + (card.parentElement?.offsetTop ?? 0);
      top = rest + card.offsetHeight / 2;
      if (middle < top) break;
      index += 1;
    }
    move(hold.id, { column, index });
  };

  const lift = (event: { x: number; y: number }) => {
    const hold = grip.current;
    const card = hold && cardAt(hold.id);
    if (!hold || !card) return;
    const box = card.getBoundingClientRect();
    hold.dx = hold.x - box.left;
    hold.dy = hold.y - box.top;
    hold.width = box.width;
    hold.last = event.x;
    root.current?.setPointerCapture(hold.pointer);
    live.current.held = { id: hold.id, by: 'pointer' };
    setHeld({ id: hold.id, by: 'pointer' });
    say('picked', live.current.columns, hold.id);
  };

  const pointed = held?.by === 'pointer' ? held.id : null;
  useEffect(() => {
    const hold = grip.current;
    if (!pointed || !hold || !ghost.current) return;
    ghost.current.style.width = `${hold.width}px`;
    ghost.current.style.transform = `translate3d(${hold.x - hold.dx}px, ${hold.y - hold.dy}px, 0)`;
  }, [pointed]);

  useEffect(() => {
    const element = root.current;
    if (!element || !pointed) return;
    const hold = (event: TouchEvent) => event.preventDefault();
    element.addEventListener('touchmove', hold, { passive: false });
    return () => element.removeEventListener('touchmove', hold);
  }, [pointed]);

  const down = (event: PointerEvent<HTMLElement>) => {
    const card = (event.target as Element).closest<HTMLElement>('[data-card]');
    const id = card?.dataset.card;
    if (!id || event.button !== 0 || live.current.held) return;
    if ((event.target as Element).closest('a, button, input')) return;
    grip.current = {
      id,
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dx: 0,
      dy: 0,
      width: 0,
      lean: 0,
      last: event.clientX,
    };
    if (event.pointerType === 'touch') {
      const at = { x: event.clientX, y: event.clientY };
      grip.current.timer = setTimeout(() => lift(at), 220);
    }
  };

  const drag = (event: PointerEvent<HTMLElement>) => {
    const hold = grip.current;
    if (!hold || hold.pointer !== event.pointerId) return;
    const far = Math.hypot(event.clientX - hold.x, event.clientY - hold.y) > 5;
    if (live.current.held?.by !== 'pointer') {
      if (!far) return;
      if (hold.timer) {
        clearTimeout(hold.timer);
        grip.current = null;
        return;
      }
      lift({ x: event.clientX, y: event.clientY });
    }
    follow(event.clientX, event.clientY);
    seek(event.clientX, event.clientY);
  };

  const up = (event: PointerEvent<HTMLElement>) => {
    const hold = grip.current;
    if (!hold || hold.pointer !== event.pointerId) return;
    clearTimeout(hold.timer);
    grip.current = null;
    if (live.current.held?.by !== 'pointer') return;
    if (event.type === 'pointercancel') giveBack(hold.id);
    else drop(hold.id);
  };

  const focus = (id: string | undefined) => {
    if (id) requestAnimationFrame(() => cardAt(id)?.focus({ preventScroll: false }));
  };

  const keys = (event: KeyboardEvent<HTMLElement>, id: string) => {
    if (event.target !== event.currentTarget) return;
    const carrying = held?.id === id && held.by === 'keys';
    const spot = find(columns, id);
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (carrying) drop(id);
      else if (!held) {
        setHeld({ id, by: 'keys' });
        say('picked', columns, id);
      }
      return;
    }
    if (event.key === 'Escape' && carrying) {
      event.preventDefault();
      event.stopPropagation();
      giveBack(id);
      focus(id);
      return;
    }
    const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const [across = 0, along = 0] = step;
    if (!carrying) {
      if (along) {
        focus(columns[spot.column]?.cards[spot.index + along]?.id);
        return;
      }
      for (let at = spot.column + across; columns[at]; at += across) {
        const cards = columns[at]?.cards ?? [];
        if (cards.length) {
          focus(cards[Math.min(spot.index, cards.length - 1)]?.id);
          return;
        }
      }
      return;
    }
    const column = Math.max(0, Math.min(columns.length - 1, spot.column + across));
    const length = columns[column]?.cards.length ?? 0;
    const most = column === spot.column ? length - 1 : length;
    const index = Math.max(0, Math.min(most, spot.index + along));
    flushSync(() => move(id, { column, index }));
    cardAt(id)?.focus();
  };

  const add = (event: FormEvent<HTMLFormElement>, column: KanbanColumn) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('title') as HTMLInputElement;
    const title = field.value.trim();
    if (!title) {
      field.focus();
      return;
    }
    const card: KanbanCard = { id: `card-${Date.now().toString(36)}`, title };
    keep(
      settled.map((one) => (one.id === column.id ? { ...one, cards: [...one.cards, card] } : one)),
    );
    onCardAdd?.(card, column.id);
    setSaid(t('added', { card: title, column: column.title }));
    field.value = '';
    field.focus();
  };

  const closeForm = (column: string) => {
    setAdding(null);
    requestAnimationFrame(() =>
      root.current?.querySelector<HTMLElement>(`[data-add="${column}"]`)?.focus(),
    );
  };

  const carried = pointed
    ? columns.flatMap((column) => column.cards).find((card) => card.id === pointed)
    : undefined;
  const canUndo = before?.after === settled && !held;

  return (
    <section
      {...props}
      ref={root}
      data-slot="kanban-board"
      aria-label={props['aria-label'] ?? t('region')}
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={up}
      onPointerCancel={up}
      className={cn('@container relative w-full text-foreground', className)}
    >
      <p id={help} className="sr-only">
        {t('instructions')}
      </p>
      <p role="status" className="sr-only">
        {said}
      </p>
      <div className="grid gap-3 @2xl:auto-cols-[minmax(13rem,1fr)] @2xl:grid-flow-col @2xl:items-start @2xl:overflow-x-auto @2xl:p-1">
        {columns.map((column) => {
          const over = column.limit !== undefined && column.cards.length > column.limit;
          const full = column.limit ? Math.min(1, column.cards.length / column.limit) : 0;
          const target = held && find(columns, held.id).column === columns.indexOf(column);
          return (
            <div
              key={column.id}
              data-part="well"
              className={cn(
                'flex min-w-0 flex-col rounded-2xl bg-muted p-2 transition-shadow duration-200',
                target && 'ring-2 ring-ring/40',
              )}
            >
              <div className="flex h-9 items-center gap-2 px-2">
                <h2 className="truncate font-semibold text-sm">{column.title}</h2>
                <span
                  className={cn(
                    'ml-auto text-xs tabular-nums',
                    over ? 'font-semibold text-foreground' : 'text-muted-foreground',
                  )}
                >
                  <span aria-hidden="true">
                    {column.cards.length}
                    {column.limit ? `/${column.limit}` : ''}
                  </span>
                  <span className="sr-only">
                    {column.limit
                      ? t('limit', { count: column.cards.length, limit: column.limit })
                      : t('count', { count: column.cards.length })}
                    {over ? `. ${t('over')}` : ''}
                  </span>
                </span>
              </div>
              <div aria-hidden="true" className="mx-2 mb-2 h-0.5 overflow-hidden rounded-full">
                <div
                  className={cn(
                    'h-full origin-left rounded-full transition-transform duration-500 ease-out motion-reduce:transition-none',
                    over ? 'bg-destructive' : dots[column.tone ?? 'neutral'],
                  )}
                  style={{ transform: `scaleX(${column.limit ? full : 1})` }}
                />
              </div>
              <ul data-column={column.id} className="relative flex min-h-14 flex-col gap-2">
                {column.cards.map((card) => {
                  const on = held?.id === card.id;
                  const away = on && held.by === 'pointer';
                  return (
                    <motion.li
                      key={card.id}
                      layout={still ? false : 'position'}
                      layoutId={still ? undefined : `${help}${card.id}`}
                      transition={SPRING_LAYOUT}
                      className="list-none"
                      style={{ zIndex: on ? 1 : 0 }}
                    >
                      {/* biome-ignore lint/a11y/useSemanticElements: A card can hold its own links and buttons, which a button cannot. */}
                      <div
                        role="button"
                        tabIndex={0}
                        data-card={card.id}
                        data-part={away ? undefined : 'panel'}
                        aria-roledescription="card"
                        aria-describedby={help}
                        aria-pressed={on}
                        onKeyDown={(event) => keys(event, card.id)}
                        onBlur={() => {
                          if (live.current.held?.by !== 'keys') return;
                          requestAnimationFrame(() => {
                            const now = live.current.held;
                            if (now?.by === 'keys' && document.activeElement !== cardAt(now.id))
                              drop(now.id);
                          });
                        }}
                        className={cn(
                          'cursor-grab select-none rounded-xl border p-3 text-left outline-none transition-[box-shadow,scale,background-color] duration-200 [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid focus-visible:outline-offset-2',
                          away
                            ? 'border-input border-dashed bg-transparent *:invisible'
                            : 'bg-card text-card-foreground shadow-xs hover:shadow-md',
                          on && held.by === 'keys' && 'scale-[1.03] shadow-xl',
                        )}
                      >
                        {renderCard?.(card) ?? (
                          <Face
                            card={card}
                            done={column.done}
                            progress={
                              card.steps
                                ? t('progress', { done: card.steps.done, total: card.steps.total })
                                : ''
                            }
                          />
                        )}
                      </div>
                    </motion.li>
                  );
                })}
                {column.cards.length ? null : (
                  <li className="grid min-h-14 list-none place-items-center rounded-xl border border-dashed text-muted-foreground text-xs">
                    {t('empty')}
                  </li>
                )}
              </ul>
              {canAdd && adding === column.id ? (
                <form
                  onSubmit={(event) => add(event, column)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') closeForm(column.id);
                  }}
                  className="mt-2 flex gap-1.5"
                >
                  <input
                    // biome-ignore lint/a11y/noAutofocus: The field opens because its button was pressed.
                    autoFocus
                    name="title"
                    aria-label={t('name')}
                    placeholder={t('name')}
                    autoComplete="off"
                    maxLength={120}
                    className="h-9 min-w-0 flex-1 rounded-lg border bg-card px-2.5 text-base outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid sm:text-sm"
                  />
                  <button
                    type="submit"
                    aria-label={t('save')}
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                  >
                    <Check aria-hidden="true" className="size-4" />
                  </button>
                </form>
              ) : canAdd ? (
                <button
                  type="button"
                  data-add={column.id}
                  aria-label={t('add', { column: column.title })}
                  onClick={() => setAdding(column.id)}
                  className="mt-1 grid h-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
                >
                  <Plus aria-hidden="true" className="size-4" />
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex h-9 justify-end">
        <button
          type="button"
          disabled={!canUndo}
          onClick={() => {
            if (!before) return;
            keep(before.columns);
            setBefore(null);
          }}
          className="flex items-center gap-1.5 rounded-lg px-3 text-muted-foreground text-xs transition-opacity duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-0"
        >
          <Undo2 aria-hidden="true" className="size-3.5" />
          {t('undo')}
        </button>
      </div>
      {carried ? (
        <div
          ref={ghost}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 cursor-grabbing will-change-transform"
        >
          <div
            data-part="panel"
            className="scale-[1.03] rounded-xl border bg-card p-3 text-card-foreground shadow-2xl"
          >
            {renderCard?.(carried) ?? <Face card={carried} progress="" />}
          </div>
        </div>
      ) : null}
    </section>
  );
}
