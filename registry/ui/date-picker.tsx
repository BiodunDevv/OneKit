'use client';

import { CalendarDays, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';
import type { Matcher } from 'react-day-picker';
import { useDismiss } from '@/lib/use-dismiss';
import { cn } from '@/lib/utils';
import { useLocale, useMessages } from '@/registry/lib/i18n';
import { Calendar, type CalendarProps } from '@/registry/ui/calendar';
import { ListboxPanel } from '@/registry/ui/combobox/listbox-panel';

export const datePickerMessages = {
  placeholder: 'Pick a date',
  clear: 'Clear the date',
  calendar: 'Choose a date',
};

export type DatePickerMessages = typeof datePickerMessages;

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  shortcuts?: { label: string; date: Date }[];
  disabledDates?: Matcher | Matcher[];
  months?: CalendarProps['captionLayout'];
  startMonth?: Date;
  endMonth?: Date;
  format?: Intl.DateTimeFormatOptions;
  clearable?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  onBlur?: () => void;
  className?: string;
  labels?: Partial<DatePickerMessages>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const two = (value: number) => String(value).padStart(2, '0');
const iso = (date: Date) =>
  `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;

export function DatePicker({
  value: given,
  defaultValue = null,
  onValueChange,
  shortcuts,
  disabledDates,
  months = 'dropdown',
  startMonth,
  endMonth,
  format = { dateStyle: 'medium' },
  clearable = false,
  disabled = false,
  id: idProp,
  name,
  onBlur,
  className,
  labels,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  ...aria
}: DatePickerProps) {
  const t = useMessages('datePicker', datePickerMessages, labels);
  const { locale } = useLocale();
  const reduce = useReducedMotion() ?? false;
  const own = useId();
  const id = idProp ?? own;
  const [inner, setInner] = useState(defaultValue);
  const value = given === undefined ? inner : given;
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(value ?? undefined);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = (back = true) => {
    setOpen(false);
    if (back) trigger.current?.focus({ preventScroll: true });
    onBlur?.();
  };

  useDismiss(open, (reason) => close(reason === 'escape'), root, {
    ignore: (target) => Boolean(panel.current?.contains(target)),
  });

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() =>
      panel.current
        ?.querySelector<HTMLElement>('[data-slot=calendar] td button[tabindex="0"]')
        ?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const shownId = useId();
  const choose = (date: Date | null) => {
    if (given === undefined) setInner(date);
    onValueChange?.(date);
    if (date) setMonth(date);
    if (open) close();
  };

  const text = value ? new Intl.DateTimeFormat(locale ?? 'en', format).format(value) : '';

  return (
    <div ref={root} className={cn('relative w-full', className)}>
      <button
        ref={trigger}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel ? `${ariaLabel}, ${text || t('placeholder')}` : undefined}
        {...aria}
        aria-labelledby={labelledBy ? `${labelledBy} ${shownId}` : undefined}
        onClick={() => {
          if (!open) setMonth(value ?? undefined);
          setOpen(!open);
        }}
        className={cn(
          'flex h-11 w-full items-center gap-2.5 rounded-full border border-border px-3.5 text-left text-sm transition-[border-color,box-shadow] hover:border-foreground/30 focus-visible:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive aria-expanded:border-foreground/40',
          clearable && value && 'pr-12',
        )}
      >
        <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span id={shownId} className={cn('truncate', !value && 'text-muted-foreground')}>
          {text || t('placeholder')}
        </span>
      </button>
      {clearable && value && !disabled ? (
        <button
          type="button"
          aria-label={t('clear')}
          onClick={() => {
            choose(null);
            trigger.current?.focus();
          }}
          className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
      {name ? <input type="hidden" name={name} value={value ? iso(value) : ''} /> : null}
      <ListboxPanel
        name="date-picker"
        open={open}
        reduce={reduce}
        triggerRef={root}
        contentRef={panel}
        className="w-max min-w-0! bg-popover"
      >
        <div
          role="dialog"
          aria-label={t('calendar')}
          className="flex max-w-[calc(100vw-1rem)] flex-col sm:flex-row"
        >
          {shortcuts?.length ? (
            <div className="flex gap-1 overflow-x-auto border-b p-2 sm:w-36 sm:flex-col sm:border-r sm:border-b-0">
              {shortcuts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={value ? iso(value) === iso(item.date) : false}
                  onClick={() => choose(item.date)}
                  className="shrink-0 rounded-full px-3 py-2 text-left text-muted-foreground text-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-primary/10 aria-pressed:text-foreground"
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
          <Calendar
            mode="single"
            selected={value ?? undefined}
            onSelect={(date) => (date ? choose(date) : close())}
            month={month}
            onMonthChange={setMonth}
            captionLayout={months}
            startMonth={startMonth}
            endMonth={endMonth}
            disabled={disabledDates}
            className="p-3 [--day:2.375rem]"
          />
        </div>
      </ListboxPanel>
    </div>
  );
}
