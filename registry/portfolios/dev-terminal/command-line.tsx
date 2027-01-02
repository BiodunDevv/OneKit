'use client';

import { CornerDownLeft } from 'lucide-react';
import { type FormEvent, type KeyboardEvent, type Ref, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { suggest } from './command';
import type { DevTerminalContent } from './types';

export interface CommandLineProps {
  content: DevTerminalContent;
  value: string;
  onValue: (value: string) => void;
  onRun: (command: string) => void;
  ref?: Ref<HTMLInputElement>;
  large?: boolean;
}

export function CommandLine({ content, value, onValue, onRun, ref, large }: CommandLineProps) {
  const { words } = content;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(-1);
  const list = open ? suggest(value, content) : [];
  const shown = list.length > 0 && !(list.length === 1 && list[0] === value);

  function run(command: string) {
    setOpen(false);
    setAt(-1);
    if (command.trim()) onRun(command);
  }

  function keys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (by) {
      event.preventDefault();
      if (!shown) return setOpen(true);
      setAt((at + by + list.length + (at < 0 && by < 0 ? 1 : 0)) % list.length);
    } else if (event.key === 'Escape' && shown) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      setAt(-1);
    }
  }

  return (
    <form
      className="relative w-full"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        run((shown && list[at]) || value);
      }}
    >
      <div
        className={cn(
          'flex items-center gap-[0.35em] font-mono font-medium tracking-tight',
          large
            ? 'text-[clamp(2rem,min(8.4vw,11dvh),6.5rem)] leading-none'
            : 'h-16 px-5 text-xl sm:text-2xl',
        )}
      >
        <span aria-hidden="true" className="select-none text-muted-foreground">
          &gt;
        </span>
        <input
          ref={ref}
          value={value}
          role="combobox"
          aria-label={words.command}
          aria-expanded={shown}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={shown && at >= 0 ? `${id}-${at}` : undefined}
          placeholder="help"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
          onChange={(event) => {
            onValue(event.target.value);
            setOpen(true);
            setAt(-1);
          }}
          onFocus={(event) => event.target.select()}
          onBlur={() => setOpen(false)}
          onKeyDown={keys}
          className={cn(
            'min-w-0 flex-1 bg-transparent caret-foreground outline-none placeholder:text-muted-foreground',
            large && 'h-[1.35em]',
          )}
        />
        <button
          type="submit"
          aria-label={words.command}
          className={cn(
            'grid shrink-0 place-items-center rounded-full bg-primary text-primary-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95',
            large ? 'size-11 sm:size-14' : 'size-10',
          )}
        >
          <CornerDownLeft aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div
        id={`${id}-list`}
        role="listbox"
        aria-label={words.try}
        data-part={large ? 'sheet' : undefined}
        hidden={!shown}
        className={cn(
          'p-1.5',
          large
            ? 'absolute inset-x-0 top-full z-20 mt-2 max-w-xl rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg'
            : 'border-border border-t',
        )}
      >
        {shown
          ? list.map((command, index) => (
              // biome-ignore lint/a11y/useKeyWithClickEvents: the field handles the keys
              // biome-ignore lint/a11y/useFocusableInteractive: the field keeps the focus
              <div
                key={command}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === at}
                onPointerDown={(event) => event.preventDefault()}
                onPointerMove={() => setAt(index)}
                onClick={() => run(command)}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center rounded-xl px-3.5 font-mono text-base sm:text-lg',
                  index === at && 'bg-muted text-foreground',
                )}
              >
                {command}
              </div>
            ))
          : null}
      </div>
    </form>
  );
}
