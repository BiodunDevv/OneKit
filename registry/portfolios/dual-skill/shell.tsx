'use client';

import {
  type ElementType,
  type FormEvent,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { at } from '../shared/paths';
import type { DualContent, Side } from './types';

interface Line {
  typed: string;
  said: string;
}

export function Shell({
  content,
  side,
  base,
  link: Link,
  within,
}: {
  content: DualContent;
  side: Side;
  base: string;
  link: ElementType;
  within: RefObject<HTMLElement | null>;
}) {
  const { name, sides, words } = content;
  const other = sides.find(({ id }) => id !== side.id) ?? side;
  const id = useId();
  const door = useRef<HTMLAnchorElement>(null);
  const [line, setLine] = useState<Line>({
    typed: 'whoami',
    said: `${name}, ${side.job.toLowerCase()}`,
  });
  const [text, setText] = useState('');

  useEffect(() => {
    const places: Record<string, Line> = {
      top: { typed: 'whoami', said: `${name}, ${side.job.toLowerCase()}` },
      play: { typed: 'open work', said: side.playText },
      services: {
        typed: 'cat services.json',
        said: side.services.map((item) => item.name).join(', '),
      },
      contact: { typed: './hello.sh', said: content.email },
    };
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const place = places[(entry.target as HTMLElement).dataset.place ?? entry.target.id];
            if (place) setLine(place);
          }
      },
      { rootMargin: '-50% 0px -49% 0px' },
    );
    for (const node of within.current?.querySelectorAll(
      '[data-place], #play, #services, #contact',
    ) ?? [])
      watch.observe(node);
    return () => watch.disconnect();
  }, [content, name, side, within]);

  const run = (event: FormEvent) => {
    event.preventDefault();
    const typed = text.trim().toLowerCase();
    setText('');
    if (!typed) return;
    const jump = { work: 'play', services: 'services', hello: 'contact' }[typed];
    if (jump) within.current?.querySelector(`#${jump}`)?.scrollIntoView({ block: 'start' });
    if (typed === 'switch') door.current?.click();
    setLine({
      typed,
      said:
        jump || typed === 'switch' ? '' : typed === 'help' ? words.shell.help : words.shell.unknown,
    });
  };

  return (
    <div className="sticky bottom-0 z-30 border-border border-t bg-background font-mono text-xs sm:text-sm">
      <form
        onSubmit={run}
        className="mx-auto grid w-full max-w-[90rem] gap-0.5 px-4 py-2.5 max-sm:pe-16 max-sm:pl-16 sm:px-8 sm:pe-24 lg:ps-60"
      >
        <p aria-live="polite" className="truncate">
          <span className="text-muted-foreground max-sm:hidden">{words.shell.at} </span>
          <span
            key={line.typed}
            className="inline-block transition-[clip-path] duration-500 ease-linear [clip-path:inset(0_0_0_0)] motion-safe:starting:[clip-path:inset(0_100%_0_0)]"
          >
            {line.typed}
          </span>
          <span className="ms-4 text-muted-foreground">{line.said}</span>
        </p>
        <label htmlFor={id} className="flex items-center gap-2 max-sm:hidden">
          <span className="text-muted-foreground">{words.shell.at}</span>
          <span className="sr-only">{words.shell.label}</span>
          <input
            id={id}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={words.shell.label}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent py-1 caret-(--glaze) outline-none placeholder:text-muted-foreground focus-visible:underline focus-visible:decoration-(--glaze) focus-visible:underline-offset-4"
          />
        </label>
        <Link
          ref={door}
          href={at(base, other.id)}
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
        >
          {other.name}
        </Link>
      </form>
    </div>
  );
}
