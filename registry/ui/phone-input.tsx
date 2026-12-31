'use client';

import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
} from 'libphonenumber-js';
import { Check, ChevronDown, Search } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
  type KeyboardEvent,
  type Ref,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { mergeRefs } from '@/lib/merge-refs';
import { useDismiss } from '@/lib/use-dismiss';
import { cn } from '@/lib/utils';
import { useLocale, useMessages } from '@/registry/lib/i18n';
import { ListboxPanel } from '@/registry/ui/combobox/listbox-panel';
import { useActiveOption } from '@/registry/ui/combobox/use-active-option';

export type { CountryCode };

export const phoneInputMessages = {
  placeholder: 'Phone number',
  country: 'Country, {name}',
  search: 'Search countries',
  countries: 'Countries',
  empty: 'No country matches.',
};

export type PhoneInputMessages = typeof phoneInputMessages;

export interface PhoneInputProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, valid: boolean) => void;
  defaultCountry?: CountryCode;
  countries?: CountryCode[];
  preferred?: CountryCode[];
  disabled?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  onBlur?: () => void;
  className?: string;
  labels?: Partial<PhoneInputMessages>;
  ref?: Ref<HTMLInputElement>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

export const isPhoneNumber = (value: string) => isValidPhoneNumber(value);

const digits = (text: string) => text.replace(/\D/g, '');
const flag = (code: string) =>
  String.fromCodePoint(...[...code].map((letter) => 127397 + letter.charCodeAt(0)));

function read(text: string, country: CountryCode) {
  const typing = new AsYouType(country);
  const shown = typing.input(text);
  const number = typing.getNumber();
  return {
    shown,
    country: typing.getCountry() ?? country,
    value: number?.number ? String(number.number) : '',
    valid: number?.isValid() ?? false,
  };
}

function start(value: string | undefined, country: CountryCode) {
  const number = value ? parsePhoneNumberFromString(value, country) : undefined;
  return number
    ? { text: number.formatNational(), country: number.country ?? country }
    : { text: value ?? '', country };
}

export function PhoneInput({
  value,
  defaultValue,
  onValueChange,
  defaultCountry = 'US',
  countries,
  preferred = [],
  disabled = false,
  id: idProp,
  name,
  placeholder,
  onBlur,
  className,
  labels,
  ref,
  ...aria
}: PhoneInputProps) {
  const t = useMessages('phoneInput', phoneInputMessages, labels);
  const { locale } = useLocale();
  const reduce = useReducedMotion() ?? false;
  const own = useId();
  const id = idProp ?? own;
  const [state, setState] = useState(() => start(value ?? defaultValue, defaultCountry));
  const [sent, setSent] = useState(value ?? defaultValue ?? '');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const caret = useRef<number | null>(null);

  if (value !== undefined && value !== sent) {
    setSent(value);
    setState(start(value, state.country));
  }

  const names = useMemo(
    () => new Intl.DisplayNames([locale ?? 'en'], { type: 'region' }),
    [locale],
  );
  const every = useMemo(() => {
    const first = new Map(preferred.map((code, at) => [code, at]));
    return (countries ?? getCountries())
      .map((code) => ({
        value: code,
        name: names.of(code) ?? code,
        dial: `+${getCountryCallingCode(code)}`,
      }))
      .sort(
        (a, b) =>
          (first.get(a.value) ?? 999) - (first.get(b.value) ?? 999) || a.name.localeCompare(b.name),
      );
  }, [countries, names, preferred]);
  const needle = query.trim().toLocaleLowerCase();
  const shown = needle
    ? every.filter(
        (item) =>
          item.name.toLocaleLowerCase().includes(needle) ||
          item.value.toLocaleLowerCase() === needle ||
          item.dial.startsWith(needle.startsWith('+') ? needle : `+${needle}`),
      )
    : every;
  const { activeValue, setActiveValue, moveActive } = useActiveOption({
    open,
    query: needle,
    value: needle ? undefined : state.country,
    enabledItems: shown,
  });
  const country = names.of(state.country) ?? state.country;

  const send = (next: string, valid: boolean) => {
    setSent(next);
    onValueChange?.(next, valid);
  };

  const type = (raw: string, at: number, erased: boolean) => {
    let text = raw;
    let before = digits(raw.slice(0, at)).length;
    if (erased && digits(raw) === digits(state.text) && raw.length < state.text.length && before) {
      const all = digits(raw);
      text = `${raw.startsWith('+') ? '+' : ''}${all.slice(0, before - 1)}${all.slice(before)}`;
      before -= 1;
    }
    const next = read(text, state.country);
    caret.current = at === raw.length && !erased ? null : before;
    setState({ text: next.shown, country: next.country });
    send(next.value, next.valid);
  };

  useLayoutEffect(() => {
    if (caret.current === null || !input.current) return;
    let left = caret.current;
    let at = 0;
    const { text } = state;
    while (at < text.length && left > 0) {
      if (/\d/.test(text[at] ?? '')) left -= 1;
      at += 1;
    }
    if (at === 0 && text.startsWith('+')) at = 1;
    input.current.setSelectionRange(at, at);
    caret.current = null;
  }, [state]);

  const close = (back = true) => {
    setOpen(false);
    setQuery('');
    if (back) trigger.current?.focus({ preventScroll: true });
  };
  useDismiss(open, (reason) => close(reason === 'escape'), root, {
    focusOutside: true,
    ignore: (target) => Boolean(panel.current?.contains(target)),
  });

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => search.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open || !activeValue || !list.current) return;
    const row = list.current.querySelector<HTMLElement>(`[data-country="${activeValue}"]`);
    if (!row) return;
    const top = row.offsetTop - list.current.offsetTop;
    const { scrollTop, clientHeight } = list.current;
    if (top < scrollTop + 8) list.current.scrollTop = top - 8;
    else if (top + row.offsetHeight > scrollTop + clientHeight - 8)
      list.current.scrollTop = top + row.offsetHeight - clientHeight + 8;
  }, [activeValue, open]);

  const pick = (code: CountryCode) => {
    const text = state.text.startsWith('+') ? '' : state.text;
    const next = read(text, code);
    setState({ text: next.shown, country: code });
    send(next.value, next.valid);
    setOpen(false);
    setQuery('');
    input.current?.focus({ preventScroll: true });
  };

  const onSearchKey = (event: KeyboardEvent<HTMLInputElement>) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => moveActive(1),
      ArrowUp: () => moveActive(-1),
      Home: () => moveActive('first'),
      End: () => moveActive('last'),
      Enter: () => activeValue && pick(activeValue as CountryCode),
      Tab: () => close(),
    };
    const move = moves[event.key];
    if (!move || event.nativeEvent.isComposing) return;
    event.preventDefault();
    move();
  };

  return (
    <div
      ref={root}
      className={cn(
        'relative flex h-11 w-full items-center rounded-full border border-border transition-[border-color,box-shadow] hover:border-foreground/30 has-[input:focus]:border-foreground/40 has-[input:focus]:ring-2 has-[input:focus]:ring-ring/40 has-aria-invalid:border-destructive',
        disabled && 'opacity-60',
        className,
      )}
    >
      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('country', { name: `${country} +${getCountryCallingCode(state.country)}` })}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex h-full shrink-0 items-center gap-1.5 rounded-l-full pr-2 pl-3.5 text-sm transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 disabled:cursor-not-allowed"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {flag(state.country)}
        </span>
        <span aria-hidden="true" className="text-muted-foreground tabular-nums">
          +{getCountryCallingCode(state.country)}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-3.5 text-muted-foreground transition-transform motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>
      <span aria-hidden="true" className="h-5 w-px shrink-0 bg-border" />
      <input
        {...aria}
        ref={mergeRefs(ref, input)}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        disabled={disabled}
        value={state.text}
        placeholder={placeholder ?? t('placeholder')}
        onBlur={onBlur}
        onChange={(event) =>
          type(
            event.target.value,
            event.target.selectionStart ?? event.target.value.length,
            (event.nativeEvent as InputEvent).inputType?.startsWith('delete') ?? false,
          )
        }
        className="h-full min-w-0 flex-1 rounded-r-full bg-transparent px-3 text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed sm:text-sm"
      />
      {name ? <input type="hidden" name={name} value={sent} /> : null}
      <ListboxPanel
        name="phone-input"
        open={open}
        reduce={reduce}
        triggerRef={root}
        contentRef={panel}
        className="min-w-72 bg-popover"
      >
        <div className="flex items-center gap-2 border-b px-4">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={search}
            role="combobox"
            type="text"
            autoComplete="off"
            aria-label={t('search')}
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={`${id}-countries`}
            aria-activedescendant={open && activeValue ? `${id}-${activeValue}` : undefined}
            value={query}
            placeholder={t('search')}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onSearchKey}
            className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
          />
        </div>
        <div
          ref={list}
          id={`${id}-countries`}
          role="listbox"
          aria-label={t('countries')}
          className="h-60 overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]"
        >
          {open
            ? shown.map((item) => (
                // biome-ignore lint/a11y/useKeyWithClickEvents: keys are handled by the search field
                // biome-ignore lint/a11y/useFocusableInteractive: the search field keeps the focus
                <div
                  key={item.value}
                  id={`${id}-${item.value}`}
                  data-country={item.value}
                  role="option"
                  aria-selected={item.value === state.country}
                  onPointerMove={() => setActiveValue(item.value)}
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => pick(item.value)}
                  className={cn(
                    'flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm [contain-intrinsic-size:auto_2.5rem] [content-visibility:auto]',
                    activeValue === item.value ? 'bg-foreground/[0.07]' : 'text-muted-foreground',
                  )}
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    {flag(item.value)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-foreground">{item.name}</span>
                  <span className="text-muted-foreground tabular-nums">{item.dial}</span>
                  {item.value === state.country ? (
                    <Check aria-hidden="true" className="size-4" />
                  ) : null}
                </div>
              ))
            : null}
          {shown.length ? null : (
            <p role="status" className="py-8 text-center text-muted-foreground text-sm">
              {t('empty')}
            </p>
          )}
        </div>
      </ListboxPanel>
    </div>
  );
}
