'use client';

import { CircleAlert } from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { contactMessages } from '@/registry/blocks/contact';
import { Button } from '@/registry/ui/button';
import { hostOf, type OutsideLink } from './elsewhere';

export interface HelloProps {
  email: string;
  links: OutsideLink[];
  words: {
    ask: string;
    askAbout: string;
    write: string;
    subject: string;
    opened: string;
    openedAbout: string;
    again: string;
    opens: string;
  };
  className?: string;
}

const order = ['name', 'email', 'message'] as const;
export type NoteField = (typeof order)[number];

export function useNote({ email, words }: Pick<HelloProps, 'email' | 'words'>) {
  const say = useMessages('contact', contactMessages);
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState<Record<NoteField, string>>({ name: '', email: '', message: '' });
  const [problems, setProblems] = useState<Partial<Record<NoteField, string>>>({});
  const [sent, setSent] = useState(false);

  const problemOf = (name: NoteField) => {
    const text = note[name].trim();
    if (!text) return say('needed');
    return name === 'email' && !/^\S+@\S+\.\S+$/.test(text) ? say('badEmail') : undefined;
  };
  const focus = (name: NoteField) =>
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus(),
    );

  return {
    id,
    form,
    note,
    sent,
    problems,
    focus,
    label: (name: NoteField) => say(name),
    filled: order.filter((name) => note[name].trim()).length,
    set: (name: NoteField, value: string) => {
      setNote({ ...note, [name]: value });
      setProblems({ ...problems, [name]: undefined });
    },
    check: (name: NoteField) => {
      const problem = problemOf(name);
      setProblems({ ...problems, [name]: problem });
      return !problem;
    },
    submit: (event?: FormEvent) => {
      event?.preventDefault();
      const found = Object.fromEntries(order.map((name) => [name, problemOf(name)]));
      setProblems(found);
      const first = order.find((name) => found[name]);
      if (first) {
        focus(first);
        return;
      }
      const body = `${note.message.trim()}\n\n${note.name.trim()}\n${note.email.trim()}`;
      location.href = `mailto:${email}?subject=${encodeURIComponent(words.subject)}&body=${encodeURIComponent(body)}`;
      setSent(true);
    },
    again: () => {
      setNote({ ...note, message: '' });
      setSent(false);
      focus('message');
    },
  };
}

export type Note = ReturnType<typeof useNote>;

export interface FieldProps {
  ask: Note;
  name: NoteField;
  label?: ReactNode;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  rows?: number;
}

export function Field({
  ask,
  name,
  label,
  className,
  labelClassName,
  inputClassName,
  rows = 4,
}: FieldProps) {
  const id = `${ask.id}-${name}`;
  const problem = ask.problems[name];
  const props = {
    id,
    name,
    value: ask.note[name],
    'aria-required': true,
    'aria-invalid': Boolean(problem) || undefined,
    'aria-describedby': problem ? `${id}-problem` : undefined,
    onChange: (event: { target: { value: string } }) => ask.set(name, event.target.value),
    className: cn(
      'w-full min-w-0 rounded-none border-current/35 border-b bg-transparent py-2 text-base text-current outline-none transition-[border-color] duration-200 focus:border-current focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4 aria-invalid:border-current aria-invalid:border-dashed',
      inputClassName,
    ),
  };
  return (
    <div className={className}>
      <label htmlFor={id} className={cn('block font-medium text-sm', labelClassName)}>
        {label ?? ask.label(name)}
      </label>
      {name === 'message' ? (
        <textarea {...props} rows={rows} className={cn('block resize-none', props.className)} />
      ) : (
        <input {...props} type={name === 'email' ? 'email' : 'text'} autoComplete={name} />
      )}
      {problem ? (
        <p
          id={`${id}-problem`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 font-medium text-sm"
        >
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {problem}
        </p>
      ) : null}
    </div>
  );
}

export function Sent({
  ask,
  words,
  className,
}: {
  ask: Note;
  words: HelloProps['words'];
  className?: string;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <div
      className={cn(
        'flex flex-col items-start transition-[opacity,translate] duration-500 motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0',
        className,
      )}
    >
      <h3
        ref={title}
        tabIndex={-1}
        className="text-balance font-semibold text-3xl tracking-tight outline-none"
      >
        {words.opened}
      </h3>
      <p className="mt-2 max-w-sm text-pretty text-lg">{words.openedAbout}</p>
      <Button variant="secondary" className="mt-6" onClick={ask.again}>
        {words.again}
      </Button>
    </div>
  );
}

const way =
  'rounded-sm font-medium underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] hover:decoration-current focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4';

export function Ways({ email, links, words, className }: HelloProps) {
  const other = links[0];
  return (
    <ul className={cn('flex flex-wrap gap-x-7 gap-y-3', className)}>
      <li>
        <a href={`mailto:${email}`} className={way}>
          {email}
        </a>
      </li>
      {other ? (
        <li>
          <a href={other.href} target="_blank" rel="noreferrer" className={way}>
            {other.label}
            <span className="sr-only"> ({words.opens.replace('{site}', hostOf(other.href))})</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
