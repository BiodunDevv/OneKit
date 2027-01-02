'use client';

import { type CSSProperties, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Lit } from '../shared/lit';
import { at } from '../shared/paths';
import { enter } from '../shared/rise';
import { turned } from '../shared/turned';
import { Bands } from './bands';
import { Big } from './big';
import { Head } from './head';
import { type PageProps, page } from './header';
import { Hello } from './hello';
import { Plan } from './plan';
import { Services } from './services';
import { Shell } from './shell';
import { icons, pill } from './style';
import { Tuner } from './tuner';
import type { Side } from './types';
import { Work } from './work';
import { Workshop } from './workshop';

const turnedBack = {
  '--background': 'var(--bar-text)',
  '--foreground': 'var(--bar)',
} as CSSProperties;

export function SidePage({
  content,
  base,
  link: Link,
  side,
  landed,
}: PageProps & { side: Side; landed?: boolean }) {
  const { projects, sides, words } = content;
  const box = useRef<HTMLDivElement>(null);
  const index = sides[1].id === side.id ? 1 : 0;
  const other = sides[index ? 0 : 1];
  const items = projects.filter((item) => item.side === side.id);
  const code = side.craft === 'code';
  const Icon = icons[side.craft];
  return (
    <div
      ref={box}
      style={index ? turned : undefined}
      className="relative bg-background text-foreground"
    >
      <section
        data-place="top"
        className={cn(
          'relative flex overflow-hidden',
          code ? 'min-h-[calc(100dvh-8.5rem)]' : 'min-h-[calc(100dvh-4rem)]',
        )}
      >
        <div
          className={cn(
            page,
            'grid items-end gap-x-8 pt-10 lg:grid-cols-[7fr_5fr]',
            index ? 'lg:ps-36' : 'lg:pe-36',
          )}
        >
          <div className="lg:self-center lg:pb-28">
            <Big
              as="h1"
              lines={side.headline}
              soft={0}
              className="text-[clamp(3.5rem,min(9.4vw,17dvh),10rem)] leading-[1.02]!"
            />
            <p className={cn('mt-6 max-w-lg text-pretty text-lg sm:text-xl', enter)}>{side.text}</p>
            <div className={cn('mt-8 flex flex-wrap gap-3', enter)}>
              <a href="#contact" className={cn(pill, 'bg-(--glaze) text-(--on-glaze)')}>
                <span className="grid size-9 place-items-center rounded-full bg-(--on-glaze) text-(--glaze)">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                {words.ask}
              </a>
              <a
                href={code ? '#play' : '#work'}
                className={cn(pill, 'border border-foreground/30 pl-5 hover:bg-muted')}
              >
                {words.work}
              </a>
            </div>
          </div>
          <div
            data-face={side.craft}
            className={cn(
              'mx-auto w-[min(74vw,30rem)] self-end transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none max-lg:mt-8 max-lg:-mb-16 lg:w-[min(100%,68dvh)]',
              !landed &&
                (index
                  ? 'motion-safe:starting:-translate-x-[40%]'
                  : 'motion-safe:starting:-translate-x-[55%]'),
            )}
          >
            <Head craft={side.craft} />
          </div>
        </div>
        <Link
          href={at(base, other.id)}
          style={index ? turnedBack : turned}
          className={cn(
            'group absolute inset-y-0 w-24 overflow-hidden bg-background text-foreground transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:w-32 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-4 motion-reduce:transition-none max-lg:hidden',
            index ? 'left-0' : 'right-0',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'absolute bottom-0 w-[68dvh] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
              index
                ? 'right-0 translate-x-[24%] group-hover:translate-x-[18%]'
                : 'left-0 -translate-x-[24%] group-hover:-translate-x-[18%]',
            )}
          >
            <Head craft={other.craft} />
          </span>
          <span
            className={cn(
              'absolute top-8 rounded-sm bg-background px-1 py-3 font-medium text-sm [writing-mode:vertical-rl]',
              index ? 'left-3 rotate-180' : 'right-3 rotate-180',
            )}
          >
            {words.switch.replace('{side}', other.name)}
          </span>
        </Link>
      </section>
      <Bands items={side.bands} />
      <div className={cn(page, 'py-24 lg:py-36')}>
        <Lit
          text={side.belief}
          className="max-w-5xl text-balance font-medium text-3xl leading-[1.18] tracking-[-0.03em] sm:text-6xl"
        />
      </div>
      {code ? (
        <Workshop side={side} items={items} base={base} link={Link} words={words} />
      ) : (
        <>
          {side.craft === 'design' ? (
            <Tuner side={side} words={words} />
          ) : (
            <Plan side={side} words={words} />
          )}
          <Work
            side={side}
            items={items}
            base={base}
            link={Link}
            words={words}
            dark={index === 1}
          />
        </>
      )}
      <Services side={side} gets={words.gets} />
      <Hello content={content} first={index} />
      {code ? <Shell content={content} side={side} base={base} link={Link} within={box} /> : null}
    </div>
  );
}
