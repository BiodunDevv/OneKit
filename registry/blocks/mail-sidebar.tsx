'use client';

import { ArrowLeft, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useId, useState } from 'react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { Switch } from '@/registry/ui/switch';

export const mailSidebarMessages = {
  folders: 'Folders',
  messages: 'Messages in {folder}',
  search: 'Search mail',
  unread: 'Unread',
  unreadMark: 'Unread.',
  back: 'Back to the list',
  empty: 'No messages here.',
  pick: 'Pick a message to read it.',
};

export type MailSidebarMessages = typeof mailSidebarMessages;

export interface MailFolder {
  id: string;
  name: string;
  icon: ReactNode;
}

export interface MailMessage {
  id: string;
  folder: string;
  from: string;
  subject: string;
  preview: string;
  time: string;
  unread?: boolean;
}

export interface MailSidebarProps {
  folders: MailFolder[];
  messages: MailMessage[];
  logo?: ReactNode;
  footer?: ReactNode;
  defaultFolder?: string;
  defaultMessage?: string;
  onOpen?: (message: MailMessage) => void;
  children?: (message: MailMessage) => ReactNode;
  className?: string;
  labels?: Partial<MailSidebarMessages>;
}

export function MailSidebar({
  folders,
  messages,
  logo,
  footer,
  defaultFolder,
  defaultMessage,
  onOpen,
  children,
  className,
  labels,
}: MailSidebarProps) {
  const t = useMessages('mailSidebar', mailSidebarMessages, labels);
  const still = useReducedMotion();
  const id = useId();
  const [folder, setFolder] = useState(defaultFolder ?? folders[0]?.id);
  const [picked, setPicked] = useState(defaultMessage);
  const [reading, setReading] = useState(false);
  const [seen, setSeen] = useState<string[]>(defaultMessage ? [defaultMessage] : []);
  const [query, setQuery] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);
  const isNew = (message: MailMessage) => Boolean(message.unread) && !seen.includes(message.id);
  const needle = query.trim().toLocaleLowerCase();
  const shown = messages.filter(
    (message) =>
      message.folder === folder &&
      (!onlyNew || isNew(message) || message.id === picked) &&
      (!needle ||
        `${message.from} ${message.subject} ${message.preview}`
          .toLocaleLowerCase()
          .includes(needle)),
  );
  const open = messages.find((message) => message.id === picked);
  const place = folders.find((item) => item.id === folder)?.name ?? '';

  return (
    <div className={cn('@container flex w-full min-w-0 bg-background text-foreground', className)}>
      <nav
        aria-label={t('folders')}
        className="flex w-14 shrink-0 flex-col items-center gap-1 border-r py-3"
      >
        {logo ? <span className="mb-2 grid size-10 place-items-center">{logo}</span> : null}
        {folders.map((item) => {
          const count = messages.filter(
            (message) => message.folder === item.id && isNew(message),
          ).length;
          const on = item.id === folder;
          return (
            <button
              key={item.id}
              type="button"
              title={item.name}
              aria-label={
                count ? `${item.name}, ${count} ${t('unread').toLocaleLowerCase()}` : item.name
              }
              aria-current={on ? 'true' : undefined}
              onClick={() => {
                setFolder(item.id);
                setReading(false);
              }}
              className={cn(
                'relative isolate grid size-10 place-items-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-ring [&_svg]:size-4.5',
                on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {on ? (
                <motion.span
                  aria-hidden="true"
                  layoutId={`${id}-folder`}
                  transition={still ? { duration: 0 } : SPRING_LAYOUT}
                  className="absolute inset-0 -z-10 rounded-xl bg-muted"
                />
              ) : null}
              {item.icon}
              {count ? (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 size-2 rounded-full bg-ember-via ring-2 ring-background"
                />
              ) : null}
            </button>
          );
        })}
        {footer ? <span className="mt-auto">{footer}</span> : null}
      </nav>

      <section
        aria-label={t('messages', { folder: place })}
        className={cn(
          'flex min-w-0 flex-1 flex-col @3xl:w-80 @3xl:flex-none @3xl:border-r',
          reading && '@max-3xl:hidden',
        )}
      >
        <div className="flex flex-col gap-2.5 border-b p-3">
          <div className="flex h-8 items-center justify-between gap-3 px-1">
            <h2 className="font-semibold text-base">{place}</h2>
            <span className="flex items-center gap-2 text-sm">
              <span id={`${id}-unread`} className="text-muted-foreground">
                {t('unread')}
              </span>
              <Switch
                aria-labelledby={`${id}-unread`}
                checked={onlyNew}
                onCheckedChange={setOnlyNew}
              />
            </span>
          </div>
          <label className="flex h-10 items-center gap-2 rounded-full border px-3.5 focus-within:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/40">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              aria-label={t('search')}
              placeholder={t('search')}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
        </div>
        <ul className="min-h-0 flex-1 divide-y overflow-y-auto">
          {shown.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                aria-current={message.id === picked ? 'true' : undefined}
                onClick={() => {
                  setPicked(message.id);
                  setReading(true);
                  setSeen((all) => (all.includes(message.id) ? all : [...all, message.id]));
                  onOpen?.(message);
                }}
                className="flex w-full flex-col gap-1 px-4 py-3.5 text-left text-sm transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 aria-[current=true]:bg-primary/5"
              >
                <span className="flex w-full items-center gap-2">
                  {isNew(message) ? (
                    <span className="size-2 shrink-0 rounded-full bg-ember-via">
                      <span className="sr-only">{t('unreadMark')}</span>
                    </span>
                  ) : null}
                  <span
                    className={cn('truncate', isNew(message) ? 'font-semibold' : 'font-medium')}
                  >
                    {message.from}
                  </span>
                  <span className="ml-auto shrink-0 text-muted-foreground text-xs">
                    {message.time}
                  </span>
                </span>
                <span className="w-full truncate">{message.subject}</span>
                <span className="line-clamp-2 text-muted-foreground text-xs leading-5">
                  {message.preview}
                </span>
              </button>
            </li>
          ))}
          {shown.length ? null : (
            <li className="px-4 py-10 text-center text-muted-foreground text-sm">{t('empty')}</li>
          )}
        </ul>
      </section>

      <div className={cn('min-w-0 flex-1 overflow-y-auto', !reading && '@max-3xl:hidden')}>
        {open ? (
          <article className="flex flex-col gap-5 p-5 @3xl:p-7">
            <button
              type="button"
              onClick={() => setReading(false)}
              className="-ml-2 inline-flex h-9 items-center gap-2 self-start rounded-full px-2.5 text-muted-foreground text-sm hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring @3xl:hidden"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t('back')}
            </button>
            <header className="flex flex-col gap-1">
              <h3 className="font-semibold text-xl tracking-tight">{open.subject}</h3>
              <p className="text-muted-foreground text-sm">
                {open.from}, {open.time}
              </p>
            </header>
            <div className="max-w-prose text-sm leading-7">{children?.(open) ?? open.preview}</div>
          </article>
        ) : (
          <p className="grid h-full place-items-center p-6 text-muted-foreground text-sm">
            {t('pick')}
          </p>
        )}
      </div>
    </div>
  );
}
