'use client';

import { ArrowRight, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type ElementType, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { useStill } from '../shared/still';
import { type Answer, answer } from './command';
import { CommandLine } from './command-line';
import { addressOf } from './go';
import { setLights } from './lights';
import { at, focus, homeOf, projectOf } from './paths';
import type { DevTerminalContent } from './types';

export const dayOf = (time: number) =>
  Math.floor((time - new Date(time).getTimezoneOffset() * 60_000) / 86_400_000);

interface OutputProps {
  answer: Answer;
  content: DevTerminalContent;
  base: string;
  link: ElementType;
  run: (command: string) => void;
}

const big = 'text-balance font-semibold text-3xl leading-[1.08] tracking-tight sm:text-5xl';

function Output({ answer: found, content, base, link: Link, run }: OutputProps) {
  const { words } = content;
  const more = (href: string, text: string) => (
    <Button asChild variant="outline" className="mt-7">
      <Link href={href}>
        {text}
        <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
      </Link>
    </Button>
  );
  const pick = (command: string) => (
    <button
      type="button"
      onClick={() => run(command)}
      className={cn(
        focus,
        'min-h-11 text-start font-medium font-mono hover:underline underline-offset-4',
      )}
    >
      {command}
    </button>
  );

  switch (found.kind) {
    case 'run':
    case 'open':
      return (
        <div className="flex flex-1 flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
            <p className="text-pretty font-medium text-lg tracking-tight sm:text-xl">
              {found.project.line}
            </p>
            <Link
              href={projectOf(base, found.project.slug)}
              className={cn(focus, 'group flex min-h-11 items-center gap-1.5 font-medium')}
            >
              {words.read}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none rtl:rotate-180"
              />
            </Link>
          </div>
          <div className="flex flex-1 items-center">
            {found.project.demo ?? found.project.picture}
          </div>
        </div>
      );
    case 'projects':
      return (
        <div>
          <ul className="border-border border-t">
            {content.projects.map((project) => (
              <li
                key={project.slug}
                className="grid items-center gap-x-8 border-border border-b py-2 sm:grid-cols-[14rem_1fr]"
              >
                {pick(`run ${project.slug}`)}
                <span className="pb-2 text-muted-foreground sm:pb-0">{project.line}</span>
              </li>
            ))}
          </ul>
          {more(at(base, 'projects'), words.allProjects)}
        </div>
      );
    case 'about':
      return (
        <div className="my-auto max-w-4xl">
          <p className={big}>{content.about.headline}</p>
          {more(at(base, 'about'), words.moreAbout)}
        </div>
      );
    case 'contact':
      return (
        <div className="my-auto">
          <p className={big}>{words.ask}</p>
          <Button asChild size="lg" className="mt-7">
            <a href={`mailto:${content.email}`}>
              <Mail aria-hidden="true" />
              {content.email}
            </a>
          </Button>
        </div>
      );
    case 'today': {
      const lesson = content.today[dayOf(Date.now()) % content.today.length];
      return (
        <div className="my-auto max-w-4xl">
          <p className={big}>{lesson?.title}</p>
          <p className="mt-4 text-pretty text-lg sm:text-xl">{lesson?.text}</p>
          <p className="mt-6 text-muted-foreground">{words.todayAbout}</p>
        </div>
      );
    }
    case 'dark':
    case 'light':
      return <p className={cn(big, 'my-auto')}>{words[found.kind]}</p>;
    case 'unknown':
      return (
        <div className="my-auto">
          <p className={cn(big, 'wrap-anywhere')}>
            {words.unknown.replace('{typed}', found.typed)}
          </p>
          <Button size="lg" className="mt-7" onClick={() => run(found.near)}>
            {words.didYouMean.replace('{near}', found.near)}
          </Button>
        </div>
      );
    default:
      return (
        <div>
          <p className="font-semibold text-xl tracking-tight">{words.helpTitle}</p>
          <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
            {words.help.map((item) => (
              <li
                key={item.command}
                className="grid grid-cols-[8.5rem_1fr] items-center gap-4 border-border border-t py-1"
              >
                {pick(item.command)}
                <span className="text-muted-foreground">{item.about}</span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export interface ScreenProps {
  content: DevTerminalContent;
  base: string;
  link: ElementType;
}

export function Screen({ content, base, link: Link }: ScreenProps) {
  const { projects, start, words } = content;
  const still = useStill();
  const [text, setText] = useState(start);
  const [ran, setRan] = useState(() => ({ id: 0, answer: answer(start, content) }));
  const [goal, setGoal] = useState(homeOf(base));
  const jump = useRef<HTMLAnchorElement>(null);
  const typing = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => () => clearInterval(typing.current), []);

  function run(command: string) {
    clearInterval(typing.current);
    const found = answer(command, content);
    setText(command);
    if (found.kind === 'open') {
      flushSync(() => setGoal(addressOf(found, base)));
      jump.current?.click();
      return;
    }
    if (found.kind === 'dark' || found.kind === 'light') setLights(found.kind === 'dark');
    setRan((last) => ({ id: last.id + 1, answer: found }));
  }

  function type(command: string) {
    clearInterval(typing.current);
    if (still) return run(command);
    let length = 0;
    setText('');
    typing.current = setInterval(() => {
      length++;
      setText(command.slice(0, length));
      if (length === command.length) run(command);
    }, 28);
  }

  const now = ran.answer.kind === 'run' ? ran.answer.project.slug : ran.answer.kind;
  const chips = [
    ...projects.map(({ slug }) => ({ name: slug, command: `run ${slug}` })),
    { name: 'today', command: 'today' },
    { name: 'help', command: 'help' },
  ];

  return (
    <section
      aria-label={words.command}
      data-slot="dev-terminal-screen"
      className="flex min-h-[calc(100dvh-3.5rem)] flex-col px-2.5 pb-2.5 sm:px-4 sm:pb-4"
    >
      <div className="px-2.5 pt-6 pb-5 sm:px-4 sm:pt-7">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-2">
          <h1 className="max-w-xl text-balance font-semibold text-xl leading-snug tracking-tight sm:text-2xl">
            {content.headline}
          </h1>
          <p className="max-w-60 text-pretty text-muted-foreground">{content.intro}</p>
        </div>
        <div className="mt-5">
          <CommandLine
            large
            content={content}
            value={text}
            onValue={(value) => {
              clearInterval(typing.current);
              setText(value);
            }}
            onRun={run}
          />
        </div>
        <fieldset className="mt-4 flex flex-wrap gap-2">
          <legend className="sr-only">{words.try}</legend>
          {chips.map(({ name, command }) => (
            <button
              key={name}
              type="button"
              aria-pressed={now === name}
              onClick={() => type(command)}
              className={cn(
                'h-9 rounded-full border px-3.5 font-medium font-mono text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                now === name
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-card-foreground hover:bg-muted',
              )}
            >
              {name}
            </button>
          ))}
        </fieldset>
      </div>
      <div
        data-part="panel"
        className="flex min-h-96 flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-card p-5 text-card-foreground sm:px-8 sm:py-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ran.id}
            initial={still ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? { opacity: 1 } : { opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: still ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            <Output answer={ran.answer} content={content} base={base} link={Link} run={type} />
          </motion.div>
        </AnimatePresence>
      </div>
      <Link ref={jump} href={goal} hidden tabIndex={-1} aria-hidden="true">
        {words.projects}
      </Link>
    </section>
  );
}
