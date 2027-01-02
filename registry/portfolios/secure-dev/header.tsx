import type { ElementType } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { ThemeButton } from '../shared/theme-button';
import { navItem } from '../shared/turned';
import { cutButton } from './cut';
import { Files } from './files';
import type { SecureDevContent, Two as TwoText } from './types';

export const page = 'mx-auto w-full max-w-[80rem] px-5 sm:px-8';
export const serif = 'font-[family-name:var(--font-serif-text,Charter,Georgia,serif)]';
export const title = `${serif} text-balance text-[2.1rem] leading-[1.1] tracking-[-0.025em] sm:text-5xl`;

export interface PageProps {
  content: SecureDevContent;
  base: string;
  link: ElementType;
}

export function Two({ text: [quiet, loud] }: { text: TwoText }) {
  return (
    <>
      {quiet} <span className="font-bold font-sans tracking-[-0.04em]">{loud}</span>
    </>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('size-7 fill-current', className)}>
      <path
        d="M3 2h13l5 5v15H8l-5-5zM12 7.2a2.9 2.9 0 0 0-1.45 5.4L9.6 17h4.8l-.95-4.4A2.9 2.9 0 0 0 12 7.2z"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function Header({ content, base, path, link: Link }: PageProps & { path: string }) {
  const { name, projects, words } = content;
  const all = { label: words.allWork, href: at(base, 'work') };
  const list = projects.map((item) => ({
    label: item.name,
    about: item.who,
    scene: item.scene,
    href: itemOf(base, 'work', item.slug),
  }));
  const links = [
    { label: words.method, href: at(base, 'method'), path: '/method' },
    { label: words.about, href: at(base, 'about'), path: '/about' },
  ];
  return (
    <header className="sticky top-0 z-50 border-border border-b bg-background">
      <div className={`${page} relative flex h-16 items-center`}>
        <Link
          href={homeOf(base)}
          aria-label={`${name}, ${words.home}`}
          className={`${focus} group flex items-center gap-2.5 font-bold tracking-[-0.03em]`}
        >
          <Mark className="transition-transform duration-300 ease-out group-hover:-rotate-90 motion-reduce:transition-none" />
          {name}
        </Link>
        <nav aria-label={words.main} className="ms-8 hidden lg:block">
          <ul className="flex items-center gap-1">
            <Drop
              label={words.work}
              on={path.startsWith('/work')}
              buttonClassName="rounded-none"
              className="justify-start px-8 pt-px"
            >
              <Files items={list} all={all} link={Link} />
            </Drop>
            {links.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.href}
                  aria-current={path === item.path ? 'page' : undefined}
                  className={`${navItem} rounded-none`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <ThemeButton />
          <Button
            asChild
            className={`${cutButton} bg-foreground text-background hover:bg-foreground/85 max-lg:hidden`}
          >
            <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
          </Button>
          <PhoneMenu
            className="size-10! lg:hidden"
            label={words.menu}
            closeLabel={words.close}
            link={Link}
            title={
              <>
                <Mark />
                {name}
              </>
            }
            current={`${base.replace(/\/$/, '')}${path}`}
            items={[{ label: words.work, href: all.href, items: list }, ...links]}
            action={
              <Button asChild size="lg" className={`${cutButton} w-full`}>
                <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
              </Button>
            }
          />
        </div>
      </div>
    </header>
  );
}
