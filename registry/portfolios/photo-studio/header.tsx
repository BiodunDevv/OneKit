import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Drop } from '../shared/drop';
import { at, focus, homeOf, itemOf } from '../shared/paths';
import { PhoneMenu } from '../shared/phone-menu';
import { Photo } from '../shared/photo';
import { ThemeButton } from '../shared/theme-button';
import { navItem, turned } from '../shared/turned';
import { Counter } from './counter';
import { shotsOf, spot } from './frames';
import type { PhotoStudioContent } from './types';

export const page = 'mx-auto w-full max-w-[90rem] px-5 sm:px-8';
export const title =
  'text-balance font-semibold text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl';

const punched =
  '[mask:linear-gradient(black,black)_top/100%_calc(100%-0.8rem)_no-repeat,linear-gradient(black,black)_bottom/100%_0.3rem_no-repeat,linear-gradient(90deg,black_0.3rem,transparent_0.3rem_0.95rem,black_0.95rem)_0_100%/1.25rem_0.85rem_round_no-repeat]';

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className={className}>
      <path
        d="M2 9V5a3 3 0 0 1 3-3h4M19 2h4a3 3 0 0 1 3 3v4M26 19v4a3 3 0 0 1-3 3h-4M9 26H5a3 3 0 0 1-3-3v-4"
        className="fill-none stroke-current"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M7 19a7 7 0 0 1 14 0Z" className="fill-current" />
    </svg>
  );
}

export interface PageProps {
  content: PhotoStudioContent;
  base: string;
  link: ElementType;
}

export function Header({ content, base, path, link: Link }: PageProps & { path: string }) {
  const { name, rolls, words } = content;
  const all = at(base, 'work');
  const shots = shotsOf(rolls);
  const list = rolls.map((roll) => {
    const kept = roll.frames[roll.kept];
    return {
      label: roll.name,
      about: roll.kind,
      href: itemOf(base, 'work', roll.slug),
      number: shots.find((shot) => shot.kept && shot.roll === roll)?.number,
      picture: kept ? (
        <Photo
          photo={{ ...kept.photo, about: '' }}
          sizes="25vw"
          style={{ objectPosition: spot(kept.at) }}
        />
      ) : null,
    };
  });
  const prices = { label: words.prices, href: at(base, 'prices') };
  const about = { label: words.about, href: at(base, 'about') };
  return (
    <header className="sticky top-0 z-50 h-16 [--bar-text:var(--film-light)] [--bar:var(--film)]">
      <div style={turned} className="relative h-full text-foreground">
        <span aria-hidden="true" className={`absolute inset-0 bg-background ${punched}`} />
        <div
          className={`${page} relative flex h-13 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]`}
        >
          <div className="flex items-center gap-4">
            <Link
              href={homeOf(base)}
              aria-label={`${name}, ${words.home}`}
              className={`${focus} group flex min-h-11 items-center gap-2.5 font-semibold text-xl tracking-[-0.03em]`}
            >
              <Logo className="size-6 transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none" />
              {name}
            </Link>
            <Counter key={path} />
          </div>
          <nav aria-label={words.main} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <Drop
                label={words.work}
                on={path.startsWith('/work')}
                buttonClassName="h-9 rounded-md"
                className="-mt-0.5 px-0"
              >
                <div className="w-full [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:[clip-path:inset(0)]">
                  <div className={`bg-background pt-3 pb-7 text-foreground ${punched}`}>
                    <ul className={`${page} grid grid-cols-4 gap-4`}>
                      {list.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="group/frame block focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
                          >
                            <span className="block aspect-[3/2] max-h-[36svh] w-full overflow-hidden bg-muted">
                              <span className="block size-full transition-transform duration-500 ease-out group-hover/frame:scale-[1.04]">
                                {item.picture}
                              </span>
                            </span>
                            <span className="mt-2.5 flex items-baseline gap-3">
                              <span className="text-muted-foreground text-xs tabular-nums">
                                {item.number}
                              </span>
                              <span className="font-semibold text-lg tracking-tight underline decoration-transparent underline-offset-4 transition-colors group-hover/frame:decoration-current">
                                {item.label}
                              </span>
                              <span className="ms-auto text-end text-muted-foreground text-sm max-xl:hidden">
                                {item.about}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className={`${page} mt-3`}>
                      <Link
                        href={all}
                        className={`${focus} inline-flex min-h-11 items-center font-medium text-sm underline underline-offset-4`}
                      >
                        {words.allWork}
                      </Link>
                    </div>
                  </div>
                </div>
              </Drop>
              <li>
                <Link
                  href={prices.href}
                  aria-current={path === '/prices' ? 'page' : undefined}
                  className={`${navItem} h-9 rounded-md`}
                >
                  {words.prices}
                </Link>
              </li>
              <li>
                <Link
                  href={about.href}
                  aria-current={path === '/about' ? 'page' : undefined}
                  className={`${navItem} h-9 rounded-md`}
                >
                  {words.about}
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-1 justify-self-end">
            <ThemeButton />
            <Button asChild size="sm" className="ms-2 max-sm:hidden">
              <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
            </Button>
            <PhoneMenu
              className="lg:hidden"
              label={words.menu}
              closeLabel={words.close}
              link={Link}
              title={
                <>
                  <Logo className="size-6" />
                  {name}
                </>
              }
              current={`${base.replace(/\/$/, '')}${path}`}
              items={[{ label: words.work, href: all, items: list }, prices, about]}
              action={
                <Button asChild size="lg" className="w-full">
                  <Link href={`${homeOf(base)}#contact`}>{words.contact}</Link>
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
}
