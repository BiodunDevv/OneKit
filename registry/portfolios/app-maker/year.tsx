'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { at, focus } from '../shared/paths';
import { Photo } from '../shared/photo';
import { enter } from '../shared/rise';
import { monthsOf } from './calendar';
import type { PageProps } from './hero';
import { Pick } from './pick';

const pause = 0.12;
const header = 64;

const button =
  'grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:text-muted-foreground disabled:opacity-50 disabled:hover:bg-transparent';

const holds =
  '(min-width: 64rem) and (min-height: 41rem) and (prefers-reduced-motion: no-preference)';

export function Year({ content, base, link: Link }: PageProps) {
  const { apps, words, years } = content;
  const [chosen, setChosen] = useState(years[0].year);
  const now = years.find(({ year }) => year === chosen) ?? years[0];
  const { releases, year } = now;
  const months = useMemo(() => monthsOf(releases, year), [releases, year]);
  const drawn = useRef(year);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const outer = track.current;
    const inner = stage.current;
    const node = reel.current;
    if (!outer || !inner || !node) return;
    const query = matchMedia(holds);
    let shown = -1;
    let request = 0;
    let last = 0;

    const goal = () => {
      const far = node.scrollWidth - node.clientWidth;
      if (!query.matches) return far > 0 ? Math.abs(node.scrollLeft) / far : 0;
      const rest = innerHeight * pause;
      const range = outer.offsetHeight - inner.offsetHeight - rest * 2;
      const gone = inner.getBoundingClientRect().top - outer.getBoundingClientRect().top - rest;
      return range > 0 ? Math.min(1, Math.max(0, gone / range)) : 0;
    };
    const draw = (part: number) => {
      shown = part;
      const way = getComputedStyle(node).direction === 'rtl' ? 1 : -1;
      const far = node.scrollWidth - node.clientWidth;
      node.style.transform = query.matches ? `translate3d(${way * far * part}px,0,0)` : '';
      if (bar.current) bar.current.style.transform = `scaleX(${part})`;
      const start = part < 0.01;
      const end = part > 0.99 || far < 1;
      setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const tick = (time: number) => {
      const passed = Math.min(0.05, (time - last) / 1000);
      last = time;
      const want = goal();
      const next = shown + (want - shown) * (1 - Math.exp(-passed * 16));
      const there = Math.abs(want - next) < 0.0002;
      draw(there ? want : next);
      request = there ? 0 : requestAnimationFrame(tick);
    };
    const run = () => {
      if (request) return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    };
    const reset = () => {
      setHeld(query.matches);
      if (query.matches) node.scrollLeft = 0;
      draw(goal());
    };
    if (drawn.current !== year) {
      drawn.current = year;
      node.scrollLeft = 0;
      const top = outer.getBoundingClientRect().top - header;
      if (query.matches && outer.getBoundingClientRect().top < header)
        scrollBy({ top, behavior: 'instant' });
    }
    reset();
    query.addEventListener?.('change', reset);
    addEventListener('scroll', run, { passive: true });
    addEventListener('resize', run);
    node.addEventListener('scroll', run, { passive: true });
    return () => {
      cancelAnimationFrame(request);
      query.removeEventListener?.('change', reset);
      removeEventListener('scroll', run);
      removeEventListener('resize', run);
      node.removeEventListener('scroll', run);
    };
  }, [year]);

  const move = (way: number) => {
    const node = reel.current;
    const card = node?.querySelector('li');
    const outer = track.current;
    const inner = stage.current;
    if (!node || !card || !outer || !inner) return;
    const step = card.offsetWidth + 20;
    if (!held) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const side = getComputedStyle(node).direction === 'rtl' ? -1 : 1;
      node.scrollBy({ left: way * side * step, behavior: calm ? 'instant' : 'smooth' });
      return;
    }
    const range = outer.offsetHeight - inner.offsetHeight - innerHeight * pause * 2;
    const far = node.scrollWidth - node.clientWidth;
    scrollBy({ top: (way * step * range) / far, behavior: 'smooth' });
  };

  return (
    <div
      ref={track}
      style={{ '--months': months.length } as CSSProperties}
      className="[@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:h-[calc(100dvh_-_4rem_+_24vh_+_max(0px,var(--months)*26.25rem_-_1.25rem_+_2*max(2rem,(100vw_-_80rem)/2_+_2rem)_-_100vw))]"
    >
      <div
        ref={stage}
        className="overflow-x-clip [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:top-16 [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:flex [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:h-[calc(100dvh_-_4rem)] [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:flex-col [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:pt-[max(1.25rem,calc((100dvh_-_49rem)/2))]"
      >
        <div className="mx-auto mb-6 [@media(min-width:64rem)_and_(max-height:47rem)]:mb-4 flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <h2
              id="year-title"
              className="font-semibold text-4xl tracking-[-0.03em] sm:text-6xl [@media(min-width:64rem)_and_(max-height:47rem)]:text-4xl"
            >
              {words.yearTitle}
            </h2>
            <p className="mt-3 max-w-lg text-pretty text-lg text-muted-foreground [@media(min-width:64rem)_and_(max-height:47rem)]:mt-1 [@media(min-width:64rem)_and_(max-height:47rem)]:text-base">
              {now.about}{' '}
              <Link
                href={at(base, 'releases')}
                className={`${focus} text-foreground whitespace-nowrap underline underline-offset-4`}
              >
                {words.allReleases}
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Pick
              label={words.pickYear}
              value={year}
              options={years.map((part) => ({ value: part.year, name: `${part.year}` }))}
              onPick={setChosen}
              className="me-2"
            />
            <button
              type="button"
              aria-label={words.before}
              disabled={edge.start}
              onClick={() => move(-1)}
              className={button}
            >
              <ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              aria-label={words.after}
              disabled={edge.end}
              onClick={() => move(1)}
              className={button}
            >
              <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
        <div className="mx-auto mb-6 [@media(min-width:64rem)_and_(max-height:47rem)]:mb-3 w-full max-w-7xl px-5 sm:px-8">
          <span
            aria-hidden="true"
            className="block h-0.5 overflow-hidden rounded-full bg-foreground/10"
          >
            <span
              ref={bar}
              style={{ transform: 'scaleX(0)' }}
              className="block size-full origin-left rounded-full bg-foreground rtl:origin-right"
            />
          </span>
        </div>
        <ul
          ref={reel}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a list that scrolls has to be reachable with the keyboard
          tabIndex={held ? undefined : 0}
          aria-label={words.yearTitle}
          className="flex snap-x snap-proximity scroll-px-5 gap-5 overflow-x-auto px-5 pt-1 pb-6 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:scroll-px-8 sm:px-8 xl:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:snap-none [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:overflow-x-visible [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:will-change-transform"
        >
          {months.map((month) => (
            <li
              key={`${year} ${month.name}`}
              data-part="panel"
              className={`${enter} flex w-[min(82vw,25rem)] shrink-0 snap-start flex-col rounded-3xl border border-border bg-card p-5 text-card-foreground [@media(min-width:64rem)_and_(min-height:41rem)_and_(prefers-reduced-motion:no-preference)]:min-h-[min(30rem,calc(100dvh_-_14.5rem))]`}
            >
              <h3 className="font-semibold text-2xl tracking-tight">{month.name}</h3>
              <ul className="mt-4 mb-5 grid gap-3 [@media(min-width:64rem)_and_(max-height:47rem)]:mt-3 [@media(min-width:64rem)_and_(max-height:47rem)]:mb-3 [@media(min-width:64rem)_and_(max-height:47rem)]:gap-2 [@media(min-width:64rem)_and_(max-height:47rem)]:text-sm">
                {month.releases.map((release) => (
                  <li key={release.week} className="grid grid-cols-[2rem_1fr] gap-x-3">
                    <span className="pt-0.5 text-muted-foreground text-sm tabular-nums">
                      {release.week}
                    </span>
                    <span>
                      <span className="block font-medium">
                        {apps.find(({ slug }) => slug === release.app)?.name} {release.version}
                      </span>
                      <span className="block text-pretty text-muted-foreground">
                        {release.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              {month.photo ? (
                <div className="relative mb-5 min-h-44 flex-1 overflow-hidden rounded-2xl bg-muted [@media(min-width:64rem)_and_(max-height:47rem)]:mb-3">
                  <Photo
                    photo={{ src: month.photo, about: '' }}
                    sizes="25rem"
                    className="absolute inset-0"
                  />
                </div>
              ) : null}
              <p className="mt-auto border-border border-t pt-4 [@media(min-width:64rem)_and_(max-height:47rem)]:pt-3 font-medium tabular-nums">
                {words.soFar.replace('{total}', `${month.total}`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
