'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { at, itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import { enter } from '../shared/rise';
import { useStill } from '../shared/still';
import { develop, Film, Pencil } from './film';
import { pickOfWeek, shotsOf, spot, zoom } from './frames';
import { type PageProps, page } from './header';

const top = 64;
const large = '(min-width: 64rem) 60vw, 100vw';
const ease = (part: number) => (part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2);
const between = (part: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (part - from) / (to - from)));

export function Hero({ content, base, link: Link }: PageProps) {
  const { rolls, words } = content;
  const shots = useMemo(() => shotsOf(rolls), [rolls]);
  const [number, setNumber] = useState(0);
  const [touched, setTouched] = useState(false);
  const still = useStill();
  const name = useId();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hello = useRef<HTMLDivElement>(null);
  const print = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const words2 = useRef<HTMLDivElement>(null);
  const shot = shots.find((item) => item.number === number);
  const [under, setUnder] = useState<typeof shot>();

  const pick = (next: number) => {
    setUnder(shot);
    setTouched(true);
    setNumber(((next - 1 + shots.length) % shots.length) + 1);
  };

  useEffect(() => {
    const row = strip.current;
    const cell = row?.querySelector<HTMLElement>(`[data-shot="${number}"]`);
    if (!row || !cell) return;
    row.scrollTo?.({
      left: cell.offsetLeft - (row.clientWidth - cell.offsetWidth) / 2,
      behavior: touched && !still ? 'smooth' : 'instant',
    });
  }, [number, touched, still]);

  useEffect(() => {
    setNumber((was) => was || pickOfWeek(shots, Date.now()));
  }, [shots]);

  useEffect(() => {
    const outer = track.current;
    const inner = stage.current;
    const photo = big.current;
    const text = words2.current;
    const cell = print.current;
    if (still || !shot || !outer || !inner || !photo || !text || !cell) return;
    const image = photo.querySelector('img');
    let plan: ReturnType<typeof zoom> | undefined;
    let request = 0;
    let corner = 0;

    const draw = () => {
      request = 0;
      if (!plan) return;
      const box = outer.getBoundingClientRect();
      const offset = Number.parseFloat(inner.style.top) || top;
      const range = box.height - inner.offsetHeight;
      const part = range > 0 ? between(offset - box.top, 0, range) : 0;
      const open = ease(between(part, 0.04, 0.72));
      const left = 1 - open;
      const scale = plan.scale ** left;
      const clip = plan.clip.map((cut) => `${cut * left}px`).join(' ');
      const shift = plan.scale === 1 ? open : (scale - plan.scale) / (1 - plan.scale);
      const growing = part > 0.01 && !!image?.complete;
      photo.style.visibility = growing ? 'visible' : 'hidden';
      cell.style.visibility = growing ? 'hidden' : '';
      photo.style.transform = `translate(-50%,-50%) translate3d(${plan.x * (1 - shift)}px,${plan.y * (1 - shift)}px,0) scale(${scale})`;
      photo.style.clipPath = `inset(${clip} round ${(corner / scale) * left}px)`;
      const told = between(part, 0.7, 0.84);
      text.style.visibility = told > 0 ? 'visible' : 'hidden';
      text.style.opacity = `${told}`;
      text.style.transform = `translate3d(0,${(1 - told) * 24}px,0)`;
      if (hello.current) hello.current.style.opacity = `${1 - between(part, 0.05, 0.3)}`;
    };
    const ask = () => {
      if (!request) request = requestAnimationFrame(draw);
    };
    const measure = () => {
      inner.style.top = `${Math.min(top, innerHeight - inner.offsetHeight)}px`;
      corner = Number.parseFloat(getComputedStyle(cell).borderTopLeftRadius) || 0;
      const from = inner.getBoundingClientRect();
      const box = cell.getBoundingClientRect();
      const shape = image?.naturalWidth ? image.naturalWidth / image.naturalHeight : 1.5;
      plan = zoom(
        { x: box.x - from.x, y: box.y - from.y, width: box.width, height: box.height },
        { width: inner.clientWidth, height: inner.clientHeight },
        shape,
        shot.at,
      );
      photo.style.width = `${plan.width}px`;
      photo.style.height = `${plan.height}px`;
      draw();
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(inner);
    image?.addEventListener('load', measure);
    cell.addEventListener('transitionend', measure);
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(request);
      watch.disconnect();
      image?.removeEventListener('load', measure);
      cell.removeEventListener('transitionend', measure);
      cell.style.visibility = '';
      removeEventListener('scroll', ask);
      removeEventListener('resize', measure);
    };
  }, [shot, still]);

  const caption = shot ? (
    <p className="max-w-xs text-pretty text-sm leading-relaxed">
      <span className="font-semibold">
        {words.frame} {shot.number}, {shot.roll.name}.
      </span>{' '}
      <span className="text-muted-foreground">{shot.note}</span>
    </p>
  ) : null;
  const steps = (
    <div className="flex shrink-0 gap-2">
      {[[words.before, -1, ArrowLeft] as const, [words.after, 1, ArrowRight] as const].map(
        ([label, by, Icon]) => (
          <Button
            key={label}
            variant="outline"
            aria-label={label}
            className="size-11 rounded-full p-0"
            onClick={() => pick(number + by)}
          >
            <Icon aria-hidden="true" className="rtl:rotate-180" />
          </Button>
        ),
      )}
    </div>
  );

  return (
    <section ref={track} aria-labelledby="hello-title" className="relative motion-safe:h-[290svh]">
      <div
        ref={stage}
        className="overflow-hidden motion-safe:sticky motion-safe:top-16 motion-safe:min-h-[calc(100svh-4rem)]"
      >
        <div className="flex flex-col motion-safe:min-h-[calc(100svh-4rem)]">
          <div
            className={`${page} grid flex-1 gap-x-10 gap-y-7 pt-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:pt-2 xl:gap-x-16`}
          >
            <div ref={hello} className="flex flex-col lg:py-8">
              <h1
                id="hello-title"
                className={`${enter} text-balance font-semibold text-[clamp(2.5rem,4.7vw,5.25rem)] leading-[0.98] tracking-[-0.045em]`}
              >
                {content.headline}
              </h1>
              <p
                className={`${enter} mt-5 max-w-md text-pretty text-base text-muted-foreground leading-relaxed delay-100 sm:text-lg`}
              >
                {content.intro}
              </p>
              <div className={`${enter} mt-7 flex flex-wrap gap-3 delay-200`}>
                <Button asChild size="lg">
                  <Link href={at(base, 'work')}>
                    {words.seeWork}
                    <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#contact">{words.contact}</a>
                </Button>
              </div>
              <div className="mt-auto flex items-end justify-between gap-6 pt-8 max-lg:hidden">
                {caption}
                {steps}
              </div>
            </div>
            <div
              ref={print}
              data-part="picture"
              data-print={number || undefined}
              className={`${enter} relative min-h-[46svh] overflow-hidden rounded-3xl bg-muted delay-100 max-lg:aspect-[4/3] max-lg:min-h-0`}
            >
              {under ? (
                <Photo
                  photo={{ ...under.photo, about: '' }}
                  sizes={large}
                  className="absolute inset-0"
                  style={{ objectPosition: spot(under.at) }}
                />
              ) : null}
              {shot ? (
                <Photo
                  key={shot.photo.src}
                  photo={shot.photo}
                  first
                  sizes={large}
                  waiting="opacity-0 invert"
                  className={cn('absolute inset-0', develop)}
                  style={{ objectPosition: spot(shot.at) }}
                />
              ) : null}
            </div>
            <div className="-mt-2 flex items-start justify-between gap-6 lg:hidden">
              {caption}
              {steps}
            </div>
          </div>

          <fieldset className="isolate mt-5 min-w-0 pb-6 sm:pb-7 lg:pb-14">
            <legend className="sr-only">{words.pick}</legend>
            <div
              ref={strip}
              className="relative flex overflow-x-auto overscroll-x-contain px-5 py-2 [scrollbar-width:none] sm:px-8"
            >
              {shots.map((item, index) => (
                <label
                  key={item.number}
                  data-shot={item.number}
                  className="group relative block w-[clamp(6.25rem,9.2vw,9.5rem)] shrink-0 cursor-pointer has-checked:z-10 has-focus-visible:z-20 has-focus-visible:outline-3 has-focus-visible:outline-ring has-focus-visible:-outline-offset-3"
                >
                  <input
                    type="radio"
                    name={name}
                    value={item.number}
                    checked={item.number === number}
                    onChange={() => pick(item.number)}
                    className="absolute inset-0 z-10 cursor-pointer appearance-none opacity-0"
                  />
                  <Film
                    frame={item}
                    number={item.number}
                    first={index < 12}
                    delay={300 + (index % 12) * 60}
                    sizes="160px"
                    className="transition-[filter] duration-200 group-hover:brightness-125 motion-reduce:transition-none"
                  />
                  {item.number === number ? <Pencil delay={touched ? 0 : 1300} /> : null}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {shot ? (
          <div className={still ? 'relative h-[70svh] overflow-hidden' : undefined}>
            <div
              ref={big}
              className={cn(
                still
                  ? 'absolute inset-0'
                  : 'invisible absolute top-1/2 left-1/2 z-10 max-w-none will-change-transform',
              )}
            >
              <Photo
                key={shot.photo.src}
                photo={shot.photo}
                sizes="100vw"
                style={{ objectPosition: spot(shot.at) }}
              />
            </div>
            <div
              ref={words2}
              className={cn(
                'absolute inset-x-0 bottom-0 z-20 pb-24 sm:pb-20',
                !still && 'invisible',
              )}
            >
              <div className={page}>
                <div className="max-w-md rounded-3xl bg-background">
                  <div
                    data-part="panel"
                    className="rounded-3xl bg-background p-6 text-foreground sm:p-8"
                  >
                    <h2 className="font-semibold text-3xl tracking-[-0.03em] sm:text-4xl">
                      {shot.roll.name}
                    </h2>
                    <p className="mt-2 text-pretty text-muted-foreground">{shot.roll.line}</p>
                    <Button asChild className="mt-5">
                      <Link href={itemOf(base, 'work', shot.roll.slug)}>
                        {words.seeRoll}
                        <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
