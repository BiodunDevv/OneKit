'use client';

import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { EASE_OUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Input } from '@/registry/ui/input';
import { Textarea } from '@/registry/ui/textarea';

export const contactMessages = {
  title: 'Talk to us',
  text: 'Tell us what you need and we will write back.',
  topic: 'What is it about?',
  name: 'Your name',
  email: 'Email',
  message: 'Message',
  needed: 'Fill this in.',
  badEmail: 'Enter a full email address.',
  send: 'Send message',
  failed: 'Your message was not sent. Try again.',
  doneTitle: 'Message sent',
  doneText: 'We will reply to {email}.',
  another: 'Send another',
};

export type ContactMessages = typeof contactMessages;

export interface ContactNote {
  topic: string;
  name: string;
  email: string;
  message: string;
}

export interface ContactWay {
  label: string;
  value: string;
  href?: string;
  newTab?: boolean;
  icon?: ReactNode;
}

export interface ContactProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  onSend?: (note: ContactNote) => void | Promise<void>;
  topics?: string[];
  ways?: ContactWay[];
  labels?: Partial<ContactMessages>;
}

const order = ['name', 'email', 'message'] as const;
type Field = (typeof order)[number];

export function Contact({
  onSend,
  topics = [],
  ways = [],
  labels,
  className,
  ...props
}: ContactProps) {
  const say = useMessages('contact', contactMessages, labels);
  const still = useReducedMotion() ?? false;
  const id = useId();
  const [note, setNote] = useState<ContactNote>({
    topic: topics[0] ?? '',
    name: '',
    email: '',
    message: '',
  });
  const [problems, setProblems] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'open' | 'sending' | 'failed' | 'sent'>('open');
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state === 'sent') sent.current?.focus();
  }, [state]);

  const set = (name: Field, value: string) => {
    setNote({ ...note, [name]: value });
    setProblems({ ...problems, [name]: undefined });
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'sending') return;
    const found: Partial<Record<Field, string>> = {};
    for (const name of order) if (!note[name].trim()) found[name] = say('needed');
    if (!found.email && !/^\S+@\S+\.\S+$/.test(note.email.trim())) found.email = say('badEmail');
    setProblems(found);
    const first = order.find((name) => found[name]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      await onSend?.({
        ...note,
        name: note.name.trim(),
        email: note.email.trim(),
        message: note.message.trim(),
      });
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="contact"
      className={cn('@container w-full', className)}
      {...props}
    >
      <div className="grid items-start gap-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] @3xl:gap-12">
        <div>
          <h2
            id={`${id}-title`}
            className="text-balance font-semibold text-3xl leading-tight tracking-tight"
          >
            {say('title')}
          </h2>
          <p className="mt-2 max-w-sm text-pretty text-muted-foreground text-sm">{say('text')}</p>
          {ways.length ? (
            <ul className="mt-8 flex flex-col gap-5">
              {ways.map((way) => (
                <li key={way.label} className="flex items-start gap-3.5">
                  {way.icon ? (
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-muted [&_svg]:size-4"
                    >
                      {way.icon}
                    </span>
                  ) : null}
                  <div className="min-w-0 text-sm">
                    <p className="text-muted-foreground text-xs leading-5">{way.label}</p>
                    <p className="whitespace-pre-line font-medium [overflow-wrap:anywhere]">
                      {way.href ? (
                        <a
                          href={way.href}
                          target={way.newTab ? '_blank' : undefined}
                          rel={way.newTab ? 'noreferrer' : undefined}
                          className="rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          {way.value}
                        </a>
                      ) : (
                        way.value
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div data-part="panel" className="min-w-0 rounded-3xl border bg-card p-5 @lg:p-7">
          {state === 'sent' ? (
            <motion.div
              initial={still ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="flex min-h-80 flex-col items-center justify-center text-center"
            >
              <span className="grid size-12 place-items-center rounded-full bg-success text-success-foreground">
                <Check aria-hidden="true" className="size-6" />
              </span>
              <h3
                ref={sent}
                tabIndex={-1}
                className="mt-5 font-semibold text-xl tracking-tight outline-none"
              >
                {say('doneTitle')}
              </h3>
              <p className="mt-1 text-muted-foreground text-sm [overflow-wrap:anywhere]">
                {say('doneText', { email: note.email.trim() })}
              </p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={() => {
                  setNote({ ...note, message: '' });
                  setState('open');
                  requestAnimationFrame(() =>
                    form.current?.querySelector<HTMLElement>('[name="message"]')?.focus(),
                  );
                }}
              >
                {say('another')}
              </Button>
            </motion.div>
          ) : (
            <form
              ref={form}
              noValidate
              onSubmit={submit}
              aria-labelledby={`${id}-title`}
              className="flex flex-col gap-5"
            >
              {topics.length ? (
                <fieldset>
                  <legend className="mb-2 px-1 font-medium text-sm">{say('topic')}</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {topics.map((topic) => (
                      <label
                        key={topic}
                        className="relative flex min-h-9 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors hover:bg-muted has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-2"
                      >
                        <input
                          type="radio"
                          name="topic"
                          value={topic}
                          checked={note.topic === topic}
                          onChange={() => setNote({ ...note, topic })}
                          className="sr-only"
                        />
                        {topic}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              <div className="grid gap-4 @lg:grid-cols-2">
                {(['name', 'email'] as const).map((name) => (
                  <Input
                    key={name}
                    name={name}
                    type={name === 'email' ? 'email' : 'text'}
                    label={say(name)}
                    autoComplete={name}
                    aria-required="true"
                    value={note[name]}
                    error={problems[name]}
                    onChange={(value) => set(name, value)}
                  />
                ))}
              </div>
              <div>
                <label htmlFor={`${id}-message`} className="mb-1.5 block px-1 font-medium text-sm">
                  {say('message')}
                </label>
                <Textarea
                  id={`${id}-message`}
                  name="message"
                  aria-required="true"
                  aria-invalid={Boolean(problems.message) || undefined}
                  aria-describedby={problems.message ? `${id}-problem` : undefined}
                  value={note.message}
                  onChange={(event) => set('message', event.target.value)}
                  className="min-h-32 rounded-2xl border-border"
                />
                {problems.message ? (
                  <p
                    id={`${id}-problem`}
                    role="alert"
                    className="mt-1.5 px-1 text-destructive text-xs"
                  >
                    {problems.message}
                  </p>
                ) : null}
              </div>
              {state === 'failed' ? (
                <p role="alert" className="text-destructive text-sm">
                  {say('failed')}
                </p>
              ) : null}
              <Button type="submit" loading={state === 'sending'} className="self-start">
                {say('send')}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
