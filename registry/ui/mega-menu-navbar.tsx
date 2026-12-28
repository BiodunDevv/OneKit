'use client';

import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Code2,
  FileText,
  GraduationCap,
  Hexagon,
  type LucideIcon,
  Menu,
  MessagesSquare,
  MoveRight,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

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

export interface MegaMenuNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  brandName?: string;
  brandHref?: string;
  logo?: React.ReactNode;
  features?: MegaMenuItem[];
  useCases?: MegaMenuItem[];
  resourceGroups?: MegaMenuResourceGroup[];
  pricingHref?: string;
  loginHref?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

type DesktopMenu = 'features' | 'use-cases' | 'resources' | null;
type MobileSection = Exclude<DesktopMenu, null>;

const DEFAULT_FEATURES: MegaMenuItem[] = [
  {
    title: 'Components',
    description: 'Pieces you can copy, change and ship.',
    href: '/docs/components',
    icon: Sparkles,
    badge: 'New',
  },
  {
    title: 'Blocks',
    description: 'Whole sections for your next page.',
    href: '/docs/blocks',
    icon: BarChart3,
  },
  {
    title: 'Motion',
    description: 'Movement that stays out of the way.',
    href: '/docs/components',
    icon: Zap,
  },
  {
    title: 'Templates',
    description: 'A head start on your next site.',
    href: '/docs/blocks',
    icon: Users,
  },
  {
    title: 'Documentation',
    description: 'How to install and use each one.',
    href: '/docs',
    icon: Code2,
  },
  {
    title: 'Open source',
    description: 'Free to use, open to change.',
    href: 'https://github.com/BiodunDevv/OneKit',
    icon: ShieldCheck,
  },
];

const DEFAULT_USE_CASES: MegaMenuItem[] = [
  {
    title: 'Landing pages',
    description: 'A strong first screen, quickly.',
    href: '/docs/blocks',
    icon: Rocket,
  },
  {
    title: 'Product sites',
    description: 'Features, proof and a clear next step.',
    href: '/docs/components',
    icon: Briefcase,
  },
  {
    title: 'Personal work',
    description: 'Show your work at its best.',
    href: '/docs/blocks',
    icon: Building2,
  },
];

const DEFAULT_RESOURCE_GROUPS: MegaMenuResourceGroup[] = [
  {
    title: 'Explore',
    links: [
      { title: 'Components', href: '/docs/components', icon: Building2 },
      { title: 'Blocks', href: '/docs/blocks', icon: Briefcase },
      { title: 'Templates', href: '/docs/blocks', icon: MessagesSquare },
    ],
  },
  {
    title: 'Learn',
    links: [
      { title: 'Documentation', href: '/docs', icon: FileText },
      { title: 'Changelog', href: '/docs', icon: Code2 },
      { title: 'GitHub', href: 'https://github.com/BiodunDevv/OneKit', icon: GraduationCap },
    ],
  },
];

function NavAction({
  href,
  children,
  variant = 'primary',
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'outline';
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'inline-flex h-8 items-center justify-center rounded-lg px-3 text-[13px] font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)] focus-visible:ring-offset-2',
        variant === 'primary' &&
          'bg-[color-mix(in_oklab,white_10%,black)] text-[color-mix(in_oklab,white_100%,transparent)] hover:bg-[color-mix(in_oklab,white_20%,black)] dark:bg-[color-mix(in_oklab,white_90%,black)] dark:text-[color-mix(in_oklab,white_10%,black)] dark:hover:bg-[color-mix(in_oklab,white_80%,black)]',
        variant === 'ghost' &&
          'text-[color-mix(in_oklab,white_30%,black)] hover:bg-[color-mix(in_oklab,white_90%,black)] hover:text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_70%,black)] dark:hover:bg-[color-mix(in_oklab,white_20%,black)] dark:hover:text-[color-mix(in_oklab,white_100%,transparent)]',
        variant === 'outline' &&
          'border border-[color-mix(in_oklab,white_80%,black)] bg-[color-mix(in_oklab,white_100%,transparent)] text-[color-mix(in_oklab,white_10%,black)] shadow-sm hover:bg-[color-mix(in_oklab,white_90%,black)] dark:border-[color-mix(in_oklab,white_20%,black)] dark:bg-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_90%,black)] dark:hover:bg-[color-mix(in_oklab,white_20%,black)]',
        className,
      )}
    >
      {children}
    </a>
  );
}

function Brand({
  brandName,
  brandHref,
  logo,
  onNavigate,
}: {
  brandName: string;
  brandHref: string;
  logo?: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={brandHref}
      onClick={onNavigate}
      className="relative z-10 flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_95%,black)]"
    >
      {logo ?? (
        <Hexagon
          aria-hidden="true"
          className="size-5 rotate-180 text-[color-mix(in_oklab,white_10%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]"
        />
      )}
      <span>{brandName}</span>
    </a>
  );
}

function MenuTrigger({
  id,
  label,
  isOpen,
  onToggle,
  onOpen,
}: {
  id: string;
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={id}
      onClick={onToggle}
      onFocus={onOpen}
      className={cn(
        'flex items-center gap-1 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors',
        'text-[color-mix(in_oklab,white_40%,black)] hover:bg-[color-mix(in_oklab,color-mix(in_oklab,white_90%,black)_80%,transparent)] hover:text-[color-mix(in_oklab,white_5%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)]',
        'dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_6%,transparent)] dark:hover:text-[color-mix(in_oklab,white_90%,black)]',
        isOpen &&
          'bg-[color-mix(in_oklab,white_90%,black)] text-[color-mix(in_oklab,white_5%,black)] dark:bg-[color-mix(in_oklab,white_8%,transparent)] dark:text-[color-mix(in_oklab,white_90%,black)]',
      )}
    >
      {label}
      <ChevronDown
        className={cn(
          'size-3.5 opacity-60 transition-transform duration-200',
          isOpen && 'rotate-180',
        )}
      />
    </button>
  );
}

function FeatureGrid({ items }: { items: MegaMenuItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.title}
            href={item.href}
            className={cn(
              'group/item flex items-start gap-3 rounded-lg p-3 transition-colors',
              'hover:bg-[color-mix(in_oklab,color-mix(in_oklab,white_90%,black)_70%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_70%,black)]',
              'dark:hover:bg-[color-mix(in_oklab,white_5%,transparent)] dark:focus-visible:ring-[color-mix(in_oklab,white_30%,black)]',
            )}
          >
            {Icon ? (
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_95%,black)] transition-colors group-hover/item:bg-[color-mix(in_oklab,white_100%,transparent)] dark:border-[color-mix(in_oklab,white_8%,transparent)] dark:bg-[color-mix(in_oklab,white_4%,transparent)] dark:group-hover/item:bg-[color-mix(in_oklab,white_8%,transparent)]">
                <Icon
                  className={cn(
                    'size-4',
                    item.iconClassName ??
                      'text-[color-mix(in_oklab,white_40%,black)] dark:text-[color-mix(in_oklab,white_70%,black)]',
                  )}
                />
              </span>
            ) : null}

            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]">
                  {item.title}
                </span>
                {item.badge ? (
                  <span className="rounded-full border border-[color-mix(in_oklab,white_80%,black)] bg-[color-mix(in_oklab,white_90%,black)] px-1.5 py-0.5 text-[10px] font-medium text-[color-mix(in_oklab,white_40%,black)] dark:border-[color-mix(in_oklab,white_10%,transparent)] dark:bg-[color-mix(in_oklab,white_6%,transparent)] dark:text-[color-mix(in_oklab,white_70%,black)]">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              {item.description ? (
                <span className="mt-1 block text-xs leading-relaxed text-[color-mix(in_oklab,white_50%,black)] dark:text-[color-mix(in_oklab,white_60%,black)]">
                  {item.description}
                </span>
              ) : null}
            </span>
          </a>
        );
      })}
    </div>
  );
}

function DesktopDropdown({
  id,
  open,
  className,
  children,
}: {
  id: string;
  open: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      aria-hidden={!open}
      className={cn(
        'absolute left-0 top-full z-50 pt-2 transition-all duration-150',
        open
          ? 'visible translate-y-0 opacity-100'
          : 'invisible translate-y-2 opacity-0 pointer-events-none',
        className,
      )}
    >
      {children}
    </div>
  );
}

function MobileAccordion({
  title,
  value,
  openSection,
  onToggle,
  children,
}: {
  title: string;
  value: MobileSection;
  openSection: MobileSection | null;
  onToggle: (value: MobileSection) => void;
  children: React.ReactNode;
}) {
  const isOpen = openSection === value;
  const contentId = `mobile-${value}-content`;

  return (
    <div className="border-b border-[color-mix(in_oklab,white_80%,black)] dark:border-[color-mix(in_oklab,white_20%,black)]">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => onToggle(value)}
        className="flex w-full items-center justify-between py-4 text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]"
      >
        {title}
        <ChevronDown
          className={cn(
            'size-4 text-[color-mix(in_oklab,white_50%,black)] transition-transform duration-200',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      <div
        id={contentId}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div className="ml-2 flex flex-col gap-1 border-l-2 border-[color-mix(in_oklab,white_90%,black)] pl-3 dark:border-[color-mix(in_oklab,white_20%,black)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenuItem({ item, onNavigate }: { item: MegaMenuItem; onNavigate: () => void }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-[color-mix(in_oklab,white_40%,black)] transition-colors hover:bg-[color-mix(in_oklab,white_90%,black)] hover:text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_10%,black)] dark:hover:text-[color-mix(in_oklab,white_100%,transparent)]"
    >
      {Icon ? <Icon className={cn('size-4', item.iconClassName)} /> : null}
      <span>{item.title}</span>
    </a>
  );
}

export function MegaMenuNavbar({
  brandName = 'OneKit',
  brandHref = '/',
  logo,
  features = DEFAULT_FEATURES,
  useCases = DEFAULT_USE_CASES,
  resourceGroups = DEFAULT_RESOURCE_GROUPS,
  pricingHref = '/templates',
  loginHref = '/docs',
  ctaHref = '/components',
  ctaLabel = 'Browse components',
  className,
  ...props
}: MegaMenuNavbarProps) {
  const [openMenu, setOpenMenu] = React.useState<DesktopMenu>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<MobileSection | null>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
      setMobileOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  const toggleDesktopMenu = (menu: Exclude<DesktopMenu, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const toggleMobileSection = (section: MobileSection) => {
    setMobileSection((current) => (current === section ? null : section));
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Pointer decoration only; nothing is lost without it.
    <header
      {...props}
      ref={navRef}
      className={cn(
        'sticky top-0 z-50 w-full border-b border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_85%,transparent)] backdrop-blur-xl',
        'dark:border-[color-mix(in_oklab,white_8%,transparent)] dark:bg-[color-mix(in_oklab,color-mix(in_oklab,white_5%,black)_85%,transparent)]',
        className,
      )}
      onMouseLeave={(event) => {
        setOpenMenu(null);
        props.onMouseLeave?.(event);
      }}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <Brand brandName={brandName} brandHref={brandHref} logo={logo} />

            <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
              <ul className="flex items-center gap-1">
                <li className="relative" onMouseEnter={() => setOpenMenu('features')}>
                  <MenuTrigger
                    id="features-mega-menu"
                    label="Features"
                    isOpen={openMenu === 'features'}
                    onToggle={() => toggleDesktopMenu('features')}
                    onOpen={() => setOpenMenu('features')}
                  />
                  <DesktopDropdown
                    id="features-mega-menu"
                    open={openMenu === 'features'}
                    className="w-[640px]"
                  >
                    <div className="rounded-xl border border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_100%,transparent)] p-3 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.55)] dark:border-[color-mix(in_oklab,white_10%,transparent)] dark:bg-[color-mix(in_oklab,white_5%,black)]">
                      <FeatureGrid items={features} />
                      <div className="mt-3 flex items-center justify-between border-t border-[color-mix(in_oklab,white_90%,black)] px-2 pt-3 dark:border-[color-mix(in_oklab,white_8%,transparent)]">
                        <span className="text-sm text-[color-mix(in_oklab,white_50%,black)] dark:text-[color-mix(in_oklab,white_60%,black)]">
                          Building something distinct?
                        </span>
                        <a
                          href="/components"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] hover:underline dark:text-[color-mix(in_oklab,white_90%,black)]"
                        >
                          Explore the library
                          <MoveRight className="size-4" />
                        </a>
                      </div>
                    </div>
                  </DesktopDropdown>
                </li>

                <li className="relative" onMouseEnter={() => setOpenMenu('use-cases')}>
                  <MenuTrigger
                    id="use-cases-mega-menu"
                    label="Use Cases"
                    isOpen={openMenu === 'use-cases'}
                    onToggle={() => toggleDesktopMenu('use-cases')}
                    onOpen={() => setOpenMenu('use-cases')}
                  />
                  <DesktopDropdown
                    id="use-cases-mega-menu"
                    open={openMenu === 'use-cases'}
                    className="w-[390px]"
                  >
                    <div className="rounded-xl border border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_100%,transparent)] p-2 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.55)] dark:border-[color-mix(in_oklab,white_10%,transparent)] dark:bg-[color-mix(in_oklab,white_5%,black)]">
                      <div className="flex flex-col gap-1">
                        {useCases.map((item) => {
                          const Icon = item.icon;

                          return (
                            <a
                              key={item.title}
                              href={item.href}
                              className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[color-mix(in_oklab,color-mix(in_oklab,white_90%,black)_70%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_70%,black)] dark:hover:bg-[color-mix(in_oklab,white_5%,transparent)] dark:focus-visible:ring-[color-mix(in_oklab,white_30%,black)]"
                            >
                              {Icon ? (
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_95%,black)] dark:border-[color-mix(in_oklab,white_8%,transparent)] dark:bg-[color-mix(in_oklab,white_4%,transparent)]">
                                  <Icon className="size-4 text-[color-mix(in_oklab,white_40%,black)] dark:text-[color-mix(in_oklab,white_70%,black)]" />
                                </span>
                              ) : null}
                              <span>
                                <span className="block text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]">
                                  {item.title}
                                </span>
                                {item.description ? (
                                  <span className="mt-0.5 block text-xs leading-relaxed text-[color-mix(in_oklab,white_50%,black)] dark:text-[color-mix(in_oklab,white_60%,black)]">
                                    {item.description}
                                  </span>
                                ) : null}
                              </span>
                            </a>
                          );
                        })}
                      </div>

                      <div className="mt-2 rounded-lg border border-[color-mix(in_oklab,white_90%,black)] bg-[color-mix(in_oklab,color-mix(in_oklab,white_95%,black)_80%,transparent)] p-4 dark:border-[color-mix(in_oklab,white_8%,transparent)] dark:bg-[color-mix(in_oklab,white_3%,transparent)]">
                        <p className="text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]">
                          Made to be remixed
                        </p>
                        <p className="mt-1 text-xs text-[color-mix(in_oklab,white_50%,black)] dark:text-[color-mix(in_oklab,white_60%,black)]">
                          Start with a detail, then make it entirely yours.
                        </p>
                        <a
                          href="/components"
                          className="mt-3 inline-flex text-xs font-medium text-[color-mix(in_oklab,white_10%,black)] hover:underline dark:text-[color-mix(in_oklab,white_90%,black)]"
                        >
                          Browse components →
                        </a>
                      </div>
                    </div>
                  </DesktopDropdown>
                </li>

                <li>
                  <a
                    href={pricingHref}
                    className="inline-flex rounded-lg px-3 py-1.5 text-[13px] font-medium text-[color-mix(in_oklab,white_40%,black)] transition-colors hover:bg-[color-mix(in_oklab,color-mix(in_oklab,white_90%,black)_80%,transparent)] hover:text-[color-mix(in_oklab,white_5%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)] dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_6%,transparent)] dark:hover:text-[color-mix(in_oklab,white_90%,black)]"
                  >
                    Templates
                  </a>
                </li>

                <li className="relative" onMouseEnter={() => setOpenMenu('resources')}>
                  <MenuTrigger
                    id="resources-mega-menu"
                    label="Resources"
                    isOpen={openMenu === 'resources'}
                    onToggle={() => toggleDesktopMenu('resources')}
                    onOpen={() => setOpenMenu('resources')}
                  />
                  <DesktopDropdown
                    id="resources-mega-menu"
                    open={openMenu === 'resources'}
                    className="left-1/2 w-[620px] -translate-x-1/2"
                  >
                    <div className="grid grid-cols-3 gap-5 rounded-xl border border-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_80%,transparent)] bg-[color-mix(in_oklab,white_100%,transparent)] p-4 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.55)] dark:border-[color-mix(in_oklab,white_10%,transparent)] dark:bg-[color-mix(in_oklab,white_5%,black)]">
                      <div className="flex flex-col justify-between rounded-lg border border-[color-mix(in_oklab,white_90%,black)] bg-[color-mix(in_oklab,color-mix(in_oklab,white_95%,black)_80%,transparent)] p-4 dark:border-[color-mix(in_oklab,white_8%,transparent)] dark:bg-[color-mix(in_oklab,white_3%,transparent)]">
                        <div>
                          <span className="flex size-9 items-center justify-center rounded-md bg-[color-mix(in_oklab,color-mix(in_oklab,white_80%,black)_70%,transparent)] text-[color-mix(in_oklab,white_30%,black)] dark:bg-[color-mix(in_oklab,white_8%,transparent)] dark:text-[color-mix(in_oklab,white_80%,black)]">
                            <BookOpen className="size-4" />
                          </span>
                          <h4 className="mt-4 text-sm font-semibold text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]">
                            Designed with restraint
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[color-mix(in_oklab,white_50%,black)] dark:text-[color-mix(in_oklab,white_60%,black)]">
                            A small set of expressive details, kept deliberately quiet.
                          </p>
                        </div>
                        <a
                          href="/about"
                          className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[color-mix(in_oklab,white_10%,black)] hover:underline dark:text-[color-mix(in_oklab,white_90%,black)]"
                        >
                          About OneKit
                          <MoveRight className="size-3.5" />
                        </a>
                      </div>

                      <div className="col-span-2 grid grid-cols-2 gap-5">
                        {resourceGroups.map((group) => (
                          <div key={group.title} className="flex flex-col gap-1">
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[color-mix(in_oklab,white_60%,black)] dark:text-[color-mix(in_oklab,white_50%,black)]">
                              {group.title}
                            </h4>
                            {group.links.map((item) => {
                              const Icon = item.icon;

                              return (
                                <a
                                  key={item.title}
                                  href={item.href}
                                  className="flex items-center gap-2 rounded-md p-2 text-sm text-[color-mix(in_oklab,white_40%,black)] transition-colors hover:bg-[color-mix(in_oklab,color-mix(in_oklab,white_90%,black)_80%,transparent)] hover:text-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_6%,transparent)] dark:hover:text-[color-mix(in_oklab,white_90%,black)]"
                                >
                                  {Icon ? (
                                    <Icon className="size-4 text-[color-mix(in_oklab,white_60%,black)]" />
                                  ) : null}
                                  {item.title}
                                </a>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </DesktopDropdown>
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              <NavAction href={loginHref} variant="ghost">
                Log in
              </NavAction>
              <NavAction href={ctaHref}>{ctaLabel}</NavAction>
            </div>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="flex size-10 items-center justify-center rounded-md text-[color-mix(in_oklab,white_40%,black)] transition-colors hover:bg-[color-mix(in_oklab,white_90%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)] dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_20%,black)] lg:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </div>

      <div
        aria-hidden={!mobileOpen}
        onClick={closeMobile}
        className={cn(
          'fixed inset-0 z-50 bg-[color-mix(in_oklab,black_60%,transparent)] backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-[color-mix(in_oklab,white_100%,transparent)] p-6 shadow-2xl transition-transform duration-300 ease-out dark:bg-[color-mix(in_oklab,white_5%,black)] lg:hidden',
          mobileOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Brand brandName={brandName} brandHref={brandHref} logo={logo} onNavigate={closeMobile} />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation menu"
            className="flex size-10 items-center justify-center rounded-md text-[color-mix(in_oklab,white_50%,black)] transition-colors hover:bg-[color-mix(in_oklab,white_90%,black)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,white_60%,black)] dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_20%,black)]"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="-mx-6 flex-1 overflow-y-auto px-6">
          <MobileAccordion
            title="Features"
            value="features"
            openSection={mobileSection}
            onToggle={toggleMobileSection}
          >
            {features.map((item) => (
              <MobileMenuItem key={item.title} item={item} onNavigate={closeMobile} />
            ))}
          </MobileAccordion>

          <MobileAccordion
            title="Use Cases"
            value="use-cases"
            openSection={mobileSection}
            onToggle={toggleMobileSection}
          >
            {useCases.map((item) => (
              <MobileMenuItem key={item.title} item={item} onNavigate={closeMobile} />
            ))}
          </MobileAccordion>

          <a
            href={pricingHref}
            onClick={closeMobile}
            className="block border-b border-[color-mix(in_oklab,white_80%,black)] py-4 text-sm font-medium text-[color-mix(in_oklab,white_5%,black)] dark:border-[color-mix(in_oklab,white_20%,black)] dark:text-[color-mix(in_oklab,white_90%,black)]"
          >
            Templates
          </a>

          <MobileAccordion
            title="Resources"
            value="resources"
            openSection={mobileSection}
            onToggle={toggleMobileSection}
          >
            {resourceGroups.flatMap((group) =>
              group.links.map((item) => (
                <MobileMenuItem
                  key={`${group.title}-${item.title}`}
                  item={item}
                  onNavigate={closeMobile}
                />
              )),
            )}
          </MobileAccordion>
        </nav>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <NavAction href={loginHref} variant="outline" className="w-full" onClick={closeMobile}>
            Log in
          </NavAction>
          <NavAction href={ctaHref} className="w-full" onClick={closeMobile}>
            {ctaLabel}
          </NavAction>
        </div>
      </aside>
    </header>
  );
}

export default MegaMenuNavbar;
