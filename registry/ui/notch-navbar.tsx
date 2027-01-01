'use client';

import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  type ComponentType,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { radiusProbe, useRadius } from '@/registry/lib/use-radius';

export interface NotchLink {
  label: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
}

export interface NotchNavbarProps extends Omit<ComponentProps<'header'>, 'children'> {
  left: readonly NotchLink[];
  right: readonly NotchLink[];
  logo: ReactNode;
  homeHref?: string;
  homeLabel?: string;
  current?: string;
  inverse?: boolean;
  link?: ElementType;
  tools?: ReactNode;
  loginLabel?: string;
  loginHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const focus = 'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring';
const kept =
  '[--notch-back:var(--background)] [--notch-front:var(--foreground)] dark:[--notch-front:color-mix(in_oklab,var(--foreground)_80%,var(--background))]';
const swapped = {
  '--background': 'var(--notch-front)',
  '--foreground': 'var(--notch-back)',
  '--ring': 'var(--notch-back)',
  '--muted': 'color-mix(in oklab, var(--notch-front) 86%, var(--notch-back))',
  '--muted-foreground': 'color-mix(in oklab, var(--notch-back) 72%, var(--notch-front))',
} as CSSProperties;
const quiet = 'font-medium text-foreground/70 transition-colors hover:text-foreground';

function Edge({ lines }: { lines: readonly [number, number] }) {
  return (
    <svg
      aria-hidden="true"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full text-foreground"
    >
      {lines.map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="100%"
          y2={y}
          stroke="currentColor"
          strokeOpacity={0.05}
          strokeWidth={0.5}
        />
      ))}
    </svg>
  );
}

function Corner({ side, round }: { side: 'left' | 'right'; round: number }) {
  const down = side === 'left';
  const near = 25 * round;
  const far = 50 - near;
  return (
    <div className={cn('relative h-full w-[50px] shrink-0', !down && '-ml-px')}>
      <div
        className="absolute inset-0 bg-background"
        style={{
          clipPath: down
            ? `path('M0 0 H50 V64 C${far} 64 ${near} 40 0 40 Z')`
            : `path('M0 0 H50 V40 C${far} 40 ${near} 64 0 64 Z')`,
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 50 64"
        className="pointer-events-none absolute inset-0 size-full text-foreground"
      >
        {[39.5, 36.5].map((y) => (
          <path
            key={y}
            d={
              down
                ? `M0 ${y} C${near} ${y} ${far} ${y + 24} 50 ${y + 24}`
                : `M0 ${y + 24} C${near} ${y + 24} ${far} ${y} 50 ${y}`
            }
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.05}
            strokeWidth={0.5}
          />
        ))}
      </svg>
    </div>
  );
}

function Links({
  items,
  link: Link,
  current,
}: {
  items: readonly NotchLink[];
  link: ElementType;
  current?: string;
}) {
  return items.map(({ label, href }) => (
    <li key={label}>
      <Link
        href={href}
        aria-current={current === href ? 'page' : undefined}
        className={cn(
          'flex h-8 items-center whitespace-nowrap px-1 text-sm aria-[current=page]:text-foreground',
          quiet,
          focus,
        )}
      >
        {label}
      </Link>
    </li>
  ));
}

export function NotchNavbar({
  left,
  right,
  logo,
  homeHref = '/',
  homeLabel = 'Home',
  current,
  inverse = false,
  link: Link = 'a',
  tools,
  loginLabel = 'Log in',
  loginHref,
  ctaLabel = 'Sign up',
  ctaHref,
  className,
  ...props
}: NotchNavbarProps) {
  const [open, setOpen] = useState(false);
  const [space, setSpace] = useState('100dvh');
  const root = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const still = useReducedMotion();
  const [probe, radius] = useRadius<HTMLSpanElement>();
  const round = Math.min(1, radius / 24);

  const measure = useCallback(() => {
    const box = root.current?.offsetParent;
    setSpace(box ? `${Math.min(box.clientHeight, window.innerHeight)}px` : '100dvh');
  }, []);

  useEffect(() => {
    if (!open) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    const covers = root.current && getComputedStyle(root.current).position === 'fixed';
    if (covers) page.style.overflow = 'hidden';
    const keys = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      burger.current?.focus();
    };
    const away = (event: Event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const resize = () => {
      if (burger.current && getComputedStyle(burger.current).display === 'none') setOpen(false);
      else measure();
    };
    document.addEventListener('keydown', keys);
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    window.addEventListener('resize', resize);
    return () => {
      if (covers) page.style.overflow = before;
      document.removeEventListener('keydown', keys);
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
      window.removeEventListener('resize', resize);
    };
  }, [open, measure]);

  return (
    <header
      ref={root}
      data-slot="notch-navbar"
      className={cn('@container fixed inset-x-0 top-0 z-50', inverse && kept, className)}
      {...props}
    >
      <span ref={probe} aria-hidden="true" className={radiusProbe} />
      <div className="text-foreground" style={inverse ? swapped : undefined}>
        <div data-part={open ? undefined : 'shape'} className="relative z-10 flex h-16">
          <div className="relative z-20 h-10 min-w-0 flex-1 bg-background">
            <Edge lines={[39.5, 36.5]} />
          </div>
          <div data-notch="" className="relative z-10 -ml-px flex h-16 shrink-0">
            <Corner side="left" round={round} />
            <div className="relative -ml-px h-full min-w-0 flex-1 bg-background">
              <Edge lines={[63.5, 60.5]} />
              <div className="relative grid size-full grid-cols-[1fr_auto_1fr] items-center gap-3 px-1 pt-1 @3xl:gap-8 @3xl:px-6">
                <nav aria-label="Main" className="hidden @3xl:block">
                  <ul className="flex gap-6">
                    <Links items={left} link={Link} current={current} />
                  </ul>
                </nav>
                <button
                  ref={burger}
                  type="button"
                  aria-label="Menu"
                  aria-expanded={open}
                  onClick={() => {
                    measure();
                    setOpen((on) => !on);
                  }}
                  className={cn('grid size-8 place-items-center @3xl:hidden', quiet, focus)}
                >
                  {open ? (
                    <X aria-hidden="true" className="size-5" />
                  ) : (
                    <Menu aria-hidden="true" className="size-5" />
                  )}
                </button>
                <Link
                  href={homeHref}
                  aria-label={homeLabel}
                  className={cn(
                    'flex shrink-0 justify-center transition-transform hover:scale-105 motion-reduce:transform-none',
                    focus,
                  )}
                >
                  {logo}
                </Link>
                <div className="hidden items-center justify-end gap-5 @3xl:flex">
                  {right.length ? (
                    <nav aria-label="More">
                      <ul className="flex gap-6">
                        <Links items={right} link={Link} current={current} />
                      </ul>
                    </nav>
                  ) : null}
                  <div className="flex shrink-0 items-center gap-4">
                    {tools}
                    {loginHref ? (
                      <Link
                        href={loginHref}
                        className={cn('whitespace-nowrap text-sm', quiet, focus)}
                      >
                        {loginLabel}
                      </Link>
                    ) : null}
                    {ctaHref ? (
                      <Link
                        href={ctaHref}
                        data-part="action"
                        className={cn(
                          focus,
                          'whitespace-nowrap rounded-full bg-foreground px-4 py-1.5 font-medium text-background text-sm shadow-foreground/10 shadow-sm transition-colors hover:bg-foreground/90',
                        )}
                      >
                        {ctaLabel}
                      </Link>
                    ) : null}
                  </div>
                </div>
                <div className="grid min-h-8 min-w-8 place-items-center @3xl:hidden">{tools}</div>
              </div>
            </div>
            <Corner side="right" round={round} />
          </div>
          <div className="relative z-20 -ml-px h-10 min-w-0 flex-1 bg-background">
            <Edge lines={[39.5, 36.5]} />
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              aria-label="Menu"
              initial={still ? { opacity: 0 } : { transform: 'translateY(-100%)' }}
              animate={still ? { opacity: 1 } : { transform: 'translateY(0%)' }}
              exit={still ? { opacity: 0 } : { transform: 'translateY(-100%)' }}
              transition={{ duration: still ? 0.15 : 0.5, ease: [0.32, 0.72, 0, 1] }}
              style={{ height: space }}
              className="absolute inset-x-0 top-0 flex flex-col overflow-y-auto overscroll-contain bg-background px-6 pt-20 pb-6 will-change-transform @3xl:hidden"
            >
              <ul className="flex-1">
                {[...left, ...right].map(({ label, href, icon: Icon }, at) => (
                  <motion.li
                    key={label}
                    initial={still ? false : { opacity: 0, transform: 'translateY(16px)' }}
                    animate={{ opacity: 1, transform: 'translateY(0px)' }}
                    transition={{
                      duration: 0.4,
                      delay: 0.14 + at * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-foreground/10 border-b"
                  >
                    <Link
                      href={href}
                      aria-current={current === href ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        focus,
                        'flex items-center justify-between gap-4 py-4 font-medium text-2xl text-foreground tracking-tight',
                      )}
                    >
                      {label}
                      {Icon ? <Icon className="size-5 text-muted-foreground" /> : null}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {loginHref || ctaHref ? (
                <div className="mt-6 flex shrink-0 gap-3">
                  {loginHref ? (
                    <Link
                      href={loginHref}
                      onClick={() => setOpen(false)}
                      data-part="well"
                      className={cn(
                        focus,
                        'flex-1 rounded-xl border border-foreground/15 p-3.5 text-center font-medium text-foreground',
                      )}
                    >
                      {loginLabel}
                    </Link>
                  ) : null}
                  {ctaHref ? (
                    <Link
                      href={ctaHref}
                      onClick={() => setOpen(false)}
                      data-part="action"
                      className={cn(
                        focus,
                        'flex-1 rounded-xl bg-foreground p-3.5 text-center font-medium text-background',
                      )}
                    >
                      {ctaLabel}
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
