'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export interface FlipBookProps extends Omit<ComponentProps<'section'>, 'children' | 'title'> {
  title: string;
  author?: string;
  cover?: string;
  pages: readonly { id: string; content: ReactNode }[];
}

const face =
  'absolute inset-0 overflow-hidden border bg-card p-4 text-card-foreground backface-hidden sm:p-6';
const step =
  'grid size-10 shrink-0 place-items-center rounded-full border border-input bg-card transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40';

export function FlipBook({
  title,
  author,
  cover,
  pages,
  className,
  onKeyDown,
  ...props
}: FlipBookProps) {
  const [turned, setTurned] = useState(0);
  const [lifted, setLifted] = useState(0);
  const still = useReducedMotion();

  const sheets = Math.ceil(pages.length / 2) + 1;
  const last = sheets - 1;
  const side = (page: number, left: boolean) => (
    <>
      <div className="h-full text-xs leading-relaxed sm:text-sm">{pages[page]?.content}</div>
      {pages[page] ? (
        <span
          className={cn(
            'absolute bottom-2 text-[10px] text-muted-foreground tabular-nums sm:bottom-3',
            left ? 'left-4 sm:left-6' : 'right-4 sm:right-6',
          )}
        >
          {page + 1}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 w-8 from-foreground/12 to-transparent',
          left ? 'right-0 bg-linear-to-l' : 'left-0 bg-linear-to-r',
        )}
      />
    </>
  );

  const turn = (to: number) => setTurned(Math.max(0, Math.min(last, to)));
  const keys = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by || event.defaultPrevented) return;
    event.preventDefault();
    turn(turned + by);
  };

  const sideAt = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const by = event.clientX < box.left + box.width / 2 ? -1 : 1;
    return turned + by < 0 || turned + by > last ? 0 : by;
  };
  const press = (event: MouseEvent<HTMLElement>) => {
    const onControl = (event.target as Element).closest(
      'a, button, input, select, textarea, label',
    );
    if (onControl || window.getSelection()?.toString()) return;
    setLifted(0);
    turn(turned + sideAt(event));
  };

  const from = turned * 2 - 1;
  const seen = [from, from + 1].filter((page) => page <= pages.length);
  const place = turned === 0 ? 'Cover' : `Page ${seen.join(' and ')} of ${pages.length}`;
  const move = still
    ? { duration: 0 }
    : { duration: 0.8, ease: [0.45, 0.05, 0.25, 1] as [number, number, number, number] };

  return (
    <section
      aria-label={title}
      data-slot="flip-book"
      className={cn('flex w-full max-w-xl flex-col items-center gap-5', className)}
      onKeyDown={keys}
      {...props}
    >
      <div className="w-full perspective-distant">
        <motion.div
          initial={false}
          animate={{ x: turned === 0 ? '-25%' : '0%' }}
          transition={move}
          onClick={press}
          onPointerMove={(event) => setLifted(event.pointerType === 'mouse' ? sideAt(event) : 0)}
          onPointerLeave={() => setLifted(0)}
          className={cn('relative aspect-3/2 w-full transform-3d', lifted && 'cursor-pointer')}
        >
          {Array.from({ length: sheets }, (_, sheet) => {
            const over = sheet < turned;
            const front = sheet * 2 - 1;
            const lift =
              lifted === 1 && sheet === turned
                ? -14
                : lifted === -1 && sheet === turned - 1
                  ? 14
                  : 0;
            return (
              <motion.div
                // biome-ignore lint/suspicious/noArrayIndexKey: Sheets never change order.
                key={sheet}
                initial={false}
                animate={{
                  rotateY: (over ? -180 : 0) + (still ? 0 : lift),
                  z: (over ? sheet : sheets - sheet) + (lift && !still ? 16 : 0),
                }}
                transition={lift ? { ...move, duration: still ? 0 : 0.35 } : move}
                className="absolute inset-y-0 left-1/2 w-1/2 origin-left transform-3d"
              >
                <div
                  inert={sheet !== turned}
                  className={cn(
                    face,
                    'rounded-r-xl',
                    sheet === 0 && 'bg-primary text-primary-foreground',
                  )}
                >
                  {sheet === 0 ? (
                    <div className="flex h-full flex-col justify-between gap-3">
                      {cover ? (
                        <img
                          src={cover}
                          alt=""
                          className="min-h-0 w-full flex-1 rounded-lg object-cover"
                        />
                      ) : (
                        <span />
                      )}
                      <div>
                        <p className="font-semibold text-sm leading-tight sm:text-xl">{title}</p>
                        {author ? <p className="mt-1 text-[11px] sm:text-sm">{author}</p> : null}
                      </div>
                    </div>
                  ) : (
                    side(front, false)
                  )}
                </div>
                <div inert={sheet !== turned - 1} className={cn(face, 'rotate-y-180 rounded-l-xl')}>
                  {side(front + 1, true)}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="flex w-full max-w-72 items-center gap-2">
        <button
          type="button"
          aria-label="Previous page"
          disabled={turned === 0}
          onClick={() => turn(turned - 1)}
          className={step}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 text-center text-muted-foreground text-sm">
          {place}
        </p>
        <button
          type="button"
          aria-label="Next page"
          disabled={turned === last}
          onClick={() => turn(turned + 1)}
          className={step}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  );
}
