'use client';

import { BookOpen, Check, ChevronRight, ChevronsUpDown, PanelLeft, Search } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useState } from 'react';
import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import {
  AnimatedSidebar,
  AnimatedSidebarContent,
  AnimatedSidebarHeader,
  AnimatedSidebarInset,
  type AnimatedSidebarProps,
  AnimatedSidebarProvider,
  AnimatedSidebarTrigger,
} from '@/registry/ui/animated-sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';

export const docsSidebarMessages = {
  label: 'Documentation',
  toggle: 'Show or hide the sidebar',
  search: 'Find a page',
  version: 'Version {version}',
  empty: 'No page matches.',
};

export type DocsSidebarMessages = typeof docsSidebarMessages;

export interface DocsSidebarSection {
  title: string;
  pages: { id: string; title: string; href?: string; tag?: string }[];
}

export interface DocsSidebarProps {
  title: string;
  logo?: ReactNode;
  versions: string[];
  onVersionChange?: (version: string) => void;
  sections: DocsSidebarSection[];
  current?: string;
  defaultCurrent?: string;
  onNavigate?: (id: string) => void;
  side?: AnimatedSidebarProps['side'];
  header?: ReactNode;
  children?: ReactNode;
  className?: string;
  labels?: Partial<DocsSidebarMessages>;
}

export function DocsSidebar({
  title,
  logo = <BookOpen aria-hidden="true" />,
  versions,
  onVersionChange,
  sections,
  current: given,
  defaultCurrent,
  onNavigate,
  side = 'left',
  header,
  children,
  className,
  labels,
}: DocsSidebarProps) {
  const t = useMessages('docsSidebar', docsSidebarMessages, labels);
  const still = useReducedMotion();
  const [inner, setInner] = useState(defaultCurrent ?? sections[0]?.pages[0]?.id);
  const current = given ?? inner;
  const [version, setVersion] = useState(versions[0] ?? '');
  const [query, setQuery] = useState('');
  const [shut, setShut] = useState<string[]>([]);
  const needle = query.trim().toLocaleLowerCase();
  const shown = sections
    .map((section) => ({
      ...section,
      pages: section.pages.filter(
        (page) =>
          !needle ||
          page.title.toLocaleLowerCase().includes(needle) ||
          section.title.toLocaleLowerCase().includes(needle),
      ),
    }))
    .filter((section) => section.pages.length);

  return (
    <AnimatedSidebarProvider className={cn('min-h-0', className)}>
      <AnimatedSidebar
        ariaLabel={t('label')}
        side={side}
        collapsible="offcanvas"
        className="min-h-0"
        panelClassName="h-full"
      >
        <AnimatedSidebarHeader className="gap-2.5 p-3">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button
                type="button"
                className="flex min-h-12 w-full items-center gap-2.5 rounded-xl p-1.5 text-left text-sm leading-tight transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring aria-expanded:bg-muted/70"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-[0.625rem] bg-primary text-primary-foreground [&_svg]:size-4.5">
                  {logo}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{title}</span>
                  <span className="block text-muted-foreground text-xs">
                    {t('version', { version })}
                  </span>
                </span>
                <ChevronsUpDown aria-hidden="true" className="size-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-52">
              {versions.map((item) => (
                <DropdownMenuItem
                  key={item}
                  onSelect={() => {
                    setVersion(item);
                    onVersionChange?.(item);
                  }}
                >
                  <span className="flex w-full items-center justify-between gap-4">
                    {t('version', { version: item })}
                    {item === version ? <Check aria-hidden="true" className="size-4" /> : null}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <label className="flex h-10 items-center gap-2 rounded-full border px-3.5 transition-[border-color,box-shadow] focus-within:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/40">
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
        </AnimatedSidebarHeader>

        <AnimatedSidebarContent className="gap-1 px-3 pb-4 [scrollbar-width:none]">
          <nav aria-label={t('label')} className="flex flex-col gap-1">
            {shown.map((section) => {
              const open = Boolean(needle) || !shut.includes(section.title);
              return (
                <section key={section.title}>
                  <h2>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() =>
                        setShut((all) =>
                          all.includes(section.title)
                            ? all.filter((item) => item !== section.title)
                            : [...all, section.title],
                        )
                      }
                      className="flex h-9 w-full items-center gap-2 rounded-xl px-2 font-medium text-sm transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {section.title}
                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          'ml-auto size-3.5 text-muted-foreground transition-transform motion-reduce:transition-none',
                          open && 'rotate-90',
                        )}
                      />
                    </button>
                  </h2>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: still ? 0 : 0.22, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <ul className="my-1 ml-3 border-l">
                          {section.pages.map((page) => {
                            const on = page.id === current;
                            const Part = page.href ? 'a' : 'button';
                            return (
                              <li key={page.id} className="relative">
                                {on ? (
                                  <motion.span
                                    aria-hidden="true"
                                    layoutId={`${title}-page`}
                                    transition={still ? { duration: 0 } : SPRING_LAYOUT}
                                    className="absolute inset-y-1.5 -left-px w-0.5 rounded-full bg-foreground"
                                  />
                                ) : null}
                                <Part
                                  {...(page.href
                                    ? { href: page.href }
                                    : { type: 'button' as const })}
                                  aria-current={on ? 'page' : undefined}
                                  onClick={() => {
                                    if (given === undefined) setInner(page.id);
                                    onNavigate?.(page.id);
                                  }}
                                  className={cn(
                                    'flex min-h-9 w-full items-center gap-2 rounded-r-xl px-3.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2',
                                    on
                                      ? 'font-medium text-foreground'
                                      : 'text-muted-foreground hover:text-foreground',
                                  )}
                                >
                                  <span className="truncate">{page.title}</span>
                                  {page.tag ? (
                                    <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 font-medium text-[11px] text-foreground">
                                      {page.tag}
                                    </span>
                                  ) : null}
                                </Part>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </section>
              );
            })}
          </nav>
          <p role="status" className="px-2 text-muted-foreground text-sm">
            {shown.length ? '' : t('empty')}
          </p>
        </AnimatedSidebarContent>
      </AnimatedSidebar>

      <AnimatedSidebarInset className="min-h-0 overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3">
          <AnimatedSidebarTrigger
            aria-label={t('toggle')}
            className="size-9 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <PanelLeft aria-hidden="true" className="size-4" />
          </AnimatedSidebarTrigger>
          <span aria-hidden="true" className="h-4 w-px bg-border" />
          <div className="flex min-w-0 flex-1 items-center gap-2 text-sm">{header}</div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </AnimatedSidebarInset>
    </AnimatedSidebarProvider>
  );
}
