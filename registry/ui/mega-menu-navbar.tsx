'use client';

import {
  Blocks,
  BookOpen,
  Briefcase,
  ChevronDown,
  Code,
  Download,
  Droplet,
  Hexagon,
  LayoutGrid,
  type LucideIcon,
  Menu,
  MessageSquare,
  Palette,
  Rocket,
  Smartphone,
  UserRound,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';

export interface MegaMenuItem {
  title: string;
  description?: string;
  href: string;
  icon?: LucideIcon;
  iconClassName?: string;
  badge?: string;
}

export interface MegaMenuResourceGroup {
  title: string;
  links: MegaMenuItem[];
}

export interface MegaMenuNavbarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  brandName?: string;
  brandHref?: string;
  logo?: ReactNode;
  features?: MegaMenuItem[];
  useCases?: MegaMenuItem[];
  resourceGroups?: MegaMenuResourceGroup[];
  pricingHref?: string;
  pricingLabel?: string;
  loginHref?: string;
  loginLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

const github = 'https://github.com/BiodunDevv/OneKit';

const DEFAULT_FEATURES: MegaMenuItem[] = [
  {
    title: 'Components',
    description: 'Buttons, forms and charts.',
    href: '/docs/components',
    icon: LayoutGrid,
  },
  {
    title: 'Blocks',
    description: 'Whole sections for a page.',
    href: '/docs/blocks',
    icon: Blocks,
  },
  {
    title: 'Liquid glass',
    description: 'Controls that bend light.',
    href: '/docs/liquid-glass',
    icon: Droplet,
  },
  {
    title: 'React Native',
    description: 'The same kit for phones.',
    href: '/docs/native',
    icon: Smartphone,
  },
  {
    title: 'Theming',
    description: 'Colours and page styles.',
    href: '/docs/theming',
    icon: Palette,
  },
  {
    title: 'Open source',
    description: 'Read and change the code.',
    href: github,
    icon: Code,
  },
];

const DEFAULT_USE_CASES: MegaMenuItem[] = [
  {
    title: 'Landing pages',
    description: 'A clear first screen.',
    href: '/docs/blocks',
    icon: Rocket,
  },
  {
    title: 'Product sites',
    description: 'Plans, forms and settings.',
    href: '/docs/blocks/pricing',
    icon: Briefcase,
  },
  {
    title: 'Personal work',
    description: 'Show what you have made.',
    href: '/docs/blocks/projector',
    icon: UserRound,
  },
];

const DEFAULT_RESOURCE_GROUPS: MegaMenuResourceGroup[] = [
  {
    title: 'Learn',
    links: [
      { title: 'Introduction', href: '/docs', icon: BookOpen },
      { title: 'Installation', href: '/docs/installation', icon: Download },
    ],
  },
  {
    title: 'Take part',
    links: [
      { title: 'Requests', href: '/docs/requests', icon: MessageSquare },
      { title: 'GitHub', href: github, icon: Code },
    ],
  },
];

const pill = 'flex h-11 items-center rounded-2xl border bg-card p-1';
const focus = 'focus-visible:outline-2 focus-visible:outline-ring';
const top =
  'relative isolate flex h-9 items-center gap-1 whitespace-nowrap rounded-xl px-3 text-sm transition-colors';

function Items({ items, columns }: { items: MegaMenuItem[]; columns: string }) {
  return (
    <ul className={cn('grid gap-1', columns)}>
      {items.map((item) => (
        <li key={item.title}>
          <a
            href={item.href}
            className={cn(
              'group/item flex h-full gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-muted',
              focus,
            )}
          >
            {item.icon ? (
              <item.icon
                aria-hidden="true"
                className={cn(
                  'mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover/item:text-foreground',
                  item.iconClassName,
                )}
              />
            ) : null}
            <span className="min-w-0">
              <span className="flex items-center gap-2 font-medium text-foreground text-sm">
                {item.title}
                {item.badge ? (
                  <>
                    {' '}
                    <span className="rounded-full bg-primary px-1.5 py-0.5 font-medium text-[10px] text-primary-foreground leading-none">
                      {item.badge}
                    </span>
                  </>
                ) : null}
              </span>
              {item.description ? (
                <span className="mt-0.5 block text-[13px] text-muted-foreground leading-snug">
                  {item.description}
                </span>
              ) : null}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Groups({ groups, columns }: { groups: MegaMenuResourceGroup[]; columns: string }) {
  return (
    <div className={cn('grid gap-x-1 gap-y-3', columns)}>
      {groups.map((group) => (
        <div key={group.title}>
          <p className="px-3 pt-1.5 pb-1 text-muted-foreground text-xs">{group.title}</p>
          <Items items={group.links} columns="" />
        </div>
      ))}
    </div>
  );
}

export function MegaMenuNavbar({
  brandName = 'OneKit',
  brandHref = '/',
  logo,
  features = DEFAULT_FEATURES,
  useCases = DEFAULT_USE_CASES,
  resourceGroups = DEFAULT_RESOURCE_GROUPS,
  pricingHref = '/docs/blocks',
  pricingLabel = 'Templates',
  loginHref = '/docs/blocks/sign-in',
  loginLabel = 'Log in',
  ctaHref = '/docs/installation',
  ctaLabel = 'Get started',
  className,
  onBlur,
  onKeyDown,
  ...props
}: MegaMenuNavbarProps) {
  const base = useId();
  const still = useReducedMotion();
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const triggers = useRef<(HTMLElement | null)[]>([]);
  const timer = useRef(0);
  const [open, setOpen] = useState<number | null>(null);
  const [kept, setKept] = useState(false);
  const [side, setSide] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');
  const [small, setSmall] = useState(false);
  const [section, setSection] = useState<number | null>(null);

  const menus = [
    {
      label: 'Features',
      wide: <Items items={features} columns="grid-cols-3" />,
      narrow: <Items items={features} columns="@md:grid-cols-2" />,
    },
    {
      label: 'Use cases',
      wide: <Items items={useCases} columns="grid-cols-3" />,
      narrow: <Items items={useCases} columns="@md:grid-cols-2" />,
    },
    { label: pricingLabel, href: pricingHref },
    {
      label: 'Resources',
      wide: <Groups groups={resourceGroups} columns="grid-cols-2" />,
      narrow: <Groups groups={resourceGroups} columns="@md:grid-cols-2" />,
    },
  ];
  const shown = open === null ? null : menus[open];
  const spring = still ? { duration: 0 } : { type: 'spring' as const, bounce: 0.1, duration: 0.42 };

  const show = (index: number, keep: boolean) => {
    window.clearTimeout(timer.current);
    setSide(open === null ? 0 : Math.sign(index - open));
    setOpen(index);
    setKept(keep);
  };
  const close = () => {
    window.clearTimeout(timer.current);
    setOpen(null);
    setOver(null);
  };
  const later = (run: () => void, wait: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(run, wait);
  };
  const point = (event: PointerEvent, index: number) => {
    if (event.pointerType !== 'mouse') return;
    setOver(index);
    if (!menus[index]?.wide) later(close, 120);
    else if (open === null) later(() => show(index, false), 60);
    else if (open !== index) show(index, false);
    else window.clearTimeout(timer.current);
  };
  const leave = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    setOver(null);
    later(close, 160);
  };

  useEffect(() => {
    const outside = (event: globalThis.PointerEvent) => {
      if (header.current?.contains(event.target as Node)) return;
      setOpen(null);
      setSmall(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      window.clearTimeout(timer.current);
    };
  }, []);

  const measure = (node: HTMLDivElement | null) => {
    if (!node) return;
    const sized = new ResizeObserver(() => setHeight(node.offsetHeight));
    sized.observe(node);
    return () => sized.disconnect();
  };

  const keys = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const links = [...(panel.current?.querySelectorAll<HTMLElement>('a') ?? [])];
    const at = links.indexOf(event.target as HTMLElement);
    const move = (target?: HTMLElement | null) => {
      if (!target) return;
      event.preventDefault();
      target.focus();
    };
    if (event.key === 'Escape') {
      if (small) {
        setSmall(false);
        burger.current?.focus();
      } else if (open !== null) {
        triggers.current[open]?.focus();
        close();
      }
      return;
    }
    const from = triggers.current.indexOf(event.target as HTMLElement);
    if (from >= 0 && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      const by = event.key === 'ArrowRight' ? 1 : -1;
      move(triggers.current[(from + by + menus.length) % menus.length]);
      return;
    }
    if (open === null) return;
    const next = event.key === 'ArrowDown' || (event.key === 'Tab' && !event.shiftKey);
    const back = event.key === 'ArrowUp' || (event.key === 'Tab' && event.shiftKey);
    if (from === open && next) move(links[0]);
    else if (at >= 0 && next && at === links.length - 1) {
      if (event.key === 'ArrowDown') return event.preventDefault();
      const after = triggers.current[open + 1] ?? header.current?.querySelector('[data-after]');
      close();
      move(after as HTMLElement | null);
    } else if (at === 0 && back) move(triggers.current[open]);
    else if (at >= 0 && event.key.startsWith('Arrow') && (next || back))
      move(links[at + (next ? 1 : -1)]);
  };

  const left = (event: FocusEvent<HTMLElement>) => {
    onBlur?.(event);
    const to = event.relatedTarget;
    if (!to || header.current?.contains(to)) return;
    close();
    setSmall(false);
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Listens for keys pressed on the links inside.
    <header
      {...props}
      ref={header}
      data-slot="mega-menu-navbar"
      onBlur={left}
      onKeyDown={keys}
      className={cn('@container sticky top-0 z-40 w-full', className)}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 @3xl:px-5">
        <a
          href={brandHref}
          className={cn(pill, focus, 'gap-2 pr-4 pl-3 font-semibold text-foreground text-sm')}
        >
          {logo ?? <Hexagon aria-hidden="true" className="size-5 fill-primary text-primary" />}
          {brandName}
        </a>

        <nav aria-label="Primary" className={cn(pill, 'hidden @3xl:flex')}>
          <ul className="flex" onPointerLeave={leave}>
            {menus.map((menu, index) => {
              const on = (over ?? open) === index;
              const inside = (
                <>
                  {on ? (
                    <motion.span
                      layoutId={`${base}-pill`}
                      transition={spring}
                      className="-z-10 absolute inset-0 rounded-xl bg-muted"
                    />
                  ) : null}
                  {menu.label}
                </>
              );
              const look = cn(
                top,
                focus,
                on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              );
              return (
                <li key={menu.label} onPointerEnter={(event) => point(event, index)}>
                  {menu.wide ? (
                    <button
                      ref={(node) => {
                        triggers.current[index] = node;
                      }}
                      type="button"
                      aria-expanded={open === index}
                      aria-controls={open === index ? `${base}-panel` : undefined}
                      onClick={() => (open === index && kept ? close() : show(index, true))}
                      className={look}
                    >
                      {inside}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-3.5 opacity-60 transition-transform duration-300 motion-reduce:transition-none',
                          open === index && 'rotate-180',
                        )}
                      />
                    </button>
                  ) : (
                    <a
                      ref={(node) => {
                        triggers.current[index] = node;
                      }}
                      href={menu.href}
                      className={look}
                    >
                      {inside}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={cn(pill, 'gap-1')}>
          <a
            data-after=""
            href={loginHref}
            className={cn(
              top,
              focus,
              'hidden text-muted-foreground hover:bg-muted hover:text-foreground @3xl:flex',
            )}
          >
            {loginLabel}
          </a>
          <Button asChild variant="accent" size="sm" className="min-h-9 whitespace-nowrap">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          <button
            ref={burger}
            type="button"
            aria-label="Menu"
            aria-expanded={small}
            aria-controls={small ? `${base}-small` : undefined}
            onClick={() => setSmall(!small)}
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground @3xl:hidden',
              focus,
            )}
          >
            {small ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <Menu aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {shown?.wide ? (
            <div
              key="wide"
              className="pointer-events-none absolute inset-x-0 top-13.5 hidden justify-center px-5 pt-2.5 @3xl:flex"
            >
              <motion.div
                ref={panel}
                id={`${base}-panel`}
                initial={{ opacity: 0, y: still ? 0 : -6, scale: still ? 1 : 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: still ? 0 : -4, scale: still ? 1 : 0.99 }}
                transition={{ duration: still ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                onPointerEnter={() => window.clearTimeout(timer.current)}
                onPointerLeave={leave}
                className="before:-top-3 pointer-events-auto relative w-full max-w-3xl origin-top rounded-3xl border bg-popover text-popover-foreground shadow-foreground/5 shadow-xl before:absolute before:inset-x-0 before:h-3"
              >
                <motion.div
                  initial={false}
                  animate={{ height }}
                  transition={spring}
                  className="overflow-hidden rounded-[inherit]"
                >
                  <div ref={measure}>
                    <motion.div
                      key={open}
                      initial={{ opacity: 0, x: still ? 0 : side * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: still ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="p-2"
                    >
                      {shown.wide}
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          ) : null}
          {small ? (
            <motion.nav
              key="small"
              id={`${base}-small`}
              aria-label="Menu"
              initial={{ opacity: 0, y: still ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: still ? 0 : -4 }}
              transition={{ duration: still ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-16 max-h-[min(32rem,75dvh)] overflow-y-auto overscroll-contain rounded-3xl border bg-popover p-2 text-popover-foreground shadow-foreground/5 shadow-xl @3xl:hidden"
            >
              {menus.map((menu, index) =>
                menu.narrow ? (
                  <div key={menu.label}>
                    <button
                      type="button"
                      aria-expanded={section === index}
                      aria-controls={`${base}-section-${index}`}
                      onClick={() => setSection(section === index ? null : index)}
                      className={cn(
                        'flex h-11 w-full items-center justify-between rounded-2xl px-3 font-medium text-sm transition-colors hover:bg-muted',
                        focus,
                      )}
                    >
                      {menu.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-4 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none',
                          section === index && 'rotate-180',
                        )}
                      />
                    </button>
                    <div
                      id={`${base}-section-${index}`}
                      inert={section !== index}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
                        section === index
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="pb-2">{menu.narrow}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={menu.label}
                    href={menu.href}
                    className={cn(
                      'flex h-11 items-center rounded-2xl px-3 font-medium text-sm transition-colors hover:bg-muted',
                      focus,
                    )}
                  >
                    {menu.label}
                  </a>
                ),
              )}
              <a
                href={loginHref}
                className={cn(
                  'mt-1 flex h-11 items-center justify-center rounded-2xl border font-medium text-sm transition-colors hover:bg-muted',
                  focus,
                )}
              >
                {loginLabel}
              </a>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default MegaMenuNavbar;
