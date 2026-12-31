'use client';

import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { type ComponentProps, useEffect, useRef } from 'react';
import { type DayButton, DayPicker } from 'react-day-picker';
import { cn } from '@/lib/utils';

export type CalendarProps = ComponentProps<typeof DayPicker>;

const arrow =
  'pointer-events-auto grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-40';

export function CalendarDay({
  day,
  modifiers,
  className,
  ...props
}: ComponentProps<typeof DayButton>) {
  const ref = useRef<HTMLButtonElement>(null);
  const end = modifiers.range_start || modifiers.range_end;
  const within = modifiers.range_middle;
  const picked = modifiers.selected && !within;

  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <button
      ref={ref}
      type="button"
      data-day={day.isoDate}
      data-picked={picked || undefined}
      className={cn(
        'relative grid size-(--day) select-none place-items-center rounded-full border border-transparent text-sm tabular-nums transition-[background-color,color,scale] duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1 active:scale-95 disabled:pointer-events-none motion-reduce:transition-none',
        picked || end
          ? 'bg-primary font-medium text-primary-foreground'
          : within
            ? 'text-foreground hover:bg-primary/15'
            : 'hover:bg-muted',
        modifiers.today && 'font-semibold',
        className,
      )}
      {...props}
    >
      {props.children}
      {modifiers.today ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-1 size-1 rounded-full',
            picked || end ? 'bg-primary-foreground' : 'bg-ember-via',
          )}
        />
      ) : null}
    </button>
  );
}

function CalendarArrow({ orientation }: { orientation?: 'up' | 'down' | 'left' | 'right' }) {
  const Icon =
    orientation === 'left' ? ChevronLeft : orientation === 'right' ? ChevronRight : ChevronDown;
  return <Icon aria-hidden="true" className="size-4" />;
}

export function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  captionLayout = 'label',
  ...props
}: CalendarProps) {
  const chosen = captionLayout !== 'label';

  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn('w-fit text-foreground [--day:2.5rem]', className)}
      classNames={{
        months: 'relative flex flex-col gap-6 sm:flex-row',
        month: 'flex flex-col gap-3',
        nav: 'pointer-events-none absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between',
        button_previous: arrow,
        button_next: arrow,
        month_caption: 'flex h-9 items-center justify-center px-10',
        caption_label: cn(
          'select-none font-semibold text-sm',
          chosen && 'flex items-center gap-1 [&_svg]:size-3.5 [&_svg]:text-muted-foreground',
        ),
        dropdowns: 'flex items-center gap-1',
        dropdown_root:
          'relative flex h-8 items-center rounded-full px-2.5 transition-colors hover:bg-muted has-focus-visible:outline-2 has-focus-visible:outline-ring',
        dropdown: 'absolute inset-0 w-full cursor-pointer bg-popover text-foreground opacity-0',
        month_grid: 'border-collapse',
        weekdays: 'flex',
        weekday: 'w-(--day) select-none py-1.5 font-normal text-muted-foreground text-xs',
        week: 'mt-1 flex',
        week_number: 'grid w-(--day) place-items-center text-muted-foreground text-xs',
        week_number_header: 'w-(--day)',
        day: 'relative size-(--day) p-0 text-center',
        range_start:
          'before:absolute before:inset-y-0 before:right-0 before:left-1/2 before:bg-primary/10 last:before:rounded-r-full',
        range_middle: 'bg-primary/10 first:rounded-l-full last:rounded-r-full',
        range_end:
          'before:absolute before:inset-y-0 before:right-1/2 before:left-0 before:bg-primary/10 first:before:rounded-l-full',
        outside: '[&_button:not([data-picked])]:text-muted-foreground',
        disabled: 'opacity-35 line-through',
        hidden: 'invisible',
        footer: 'pt-3 text-muted-foreground text-sm',
        ...classNames,
      }}
      components={{
        Chevron: CalendarArrow,
        DayButton: CalendarDay,
        ...components,
      }}
      {...props}
      labels={{
        labelDayButton: (day, { today, selected }) =>
          [
            today ? 'Today' : '',
            new Intl.DateTimeFormat(props.locale?.code ?? 'en', { dateStyle: 'full' }).format(day),
            selected ? 'selected' : '',
          ]
            .filter(Boolean)
            .join(', '),
        ...props.labels,
      }}
    />
  );
}
