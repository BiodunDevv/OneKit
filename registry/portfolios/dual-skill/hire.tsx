'use client';

import { ArrowRight, Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { at } from '../shared/paths';
import { useStill } from '../shared/still';
import { turned } from '../shared/turned';
import { Big } from './big';
import type { PageProps } from './header';
import { page } from './header';
import { icons, poster } from './style';
import { useMedia } from './use-media';

const button =
  'mt-auto inline-flex h-12 w-fit items-center gap-2.5 rounded-full px-5.5 font-medium text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4';
const name = 'text-[clamp(2.4rem,3.9vw,3.75rem)] leading-[1.05]';

export function Hire({ content, base, link: Link }: PageProps) {
  const { home, sides, words } = content;
  const { both, text, title } = home.hire;
  const box = useRef<HTMLUListElement>(null);
  const still = useStill();
  const wide = useMedia('(min-width: 64rem)');
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 1', 'center 0.6'] });
  const left = useTransform(scrollYProgress, (value) => (1 - value) ** 2);
  const one = useTransform(left, (value) => `translate3d(${value * -60}%,0,0)`);
  const two = useTransform(left, (value) => `translate3d(${value * 60}%,0,0)`);
  const up = useTransform(left, (value) => `translate3d(0,${value * 30}%,0)`);
  const moves = wide && !still;
  return (
    <section aria-labelledby="hire-title" className="overflow-clip py-20 lg:py-32">
      <div className={cn(page, 'grid items-end gap-x-16 gap-y-5 lg:grid-cols-[7fr_4fr]')}>
        <Big id="hire-title" lines={title} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">{text}</p>
      </div>
      <ul ref={box} className={cn(page, 'mt-10 grid gap-4 lg:mt-14 lg:grid-cols-[1fr_1.15fr_1fr]')}>
        {sides.map((side, index) => {
          const Icon = icons[side.craft];
          return (
            <motion.li
              key={side.id}
              style={
                {
                  ...(index ? turned : undefined),
                  transform: moves ? (index ? two : one) : undefined,
                } as never
              }
              className={cn(
                'flex flex-col rounded-3xl p-6 text-foreground sm:p-8',
                index ? 'bg-background lg:order-3' : 'bg-muted lg:order-1',
              )}
            >
              <Icon aria-hidden="true" className="size-7" />
              <h3 className={cn(poster, name, 'mt-5')}>{side.job}</h3>
              <ul className="mt-5 mb-8">
                {side.services.map((item) => (
                  <li key={item.name} className="border-foreground/20 border-t py-3.5">
                    <span className="block font-medium text-lg">{item.name}</span>
                    <span className="text-muted-foreground">{item.price}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`${at(base, side.id)}#services`}
                className={cn(button, 'bg-foreground text-background')}
              >
                {side.enter}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </motion.li>
          );
        })}
        <motion.li
          style={{ transform: moves ? up : undefined }}
          className="relative z-10 flex flex-col rounded-3xl bg-(--glaze) p-6 text-(--on-glaze) max-lg:order-first sm:p-8 lg:order-2"
        >
          <span aria-hidden="true" className="flex gap-2">
            {sides.map((side) => {
              const Icon = icons[side.craft];
              return <Icon key={side.id} className="size-7" />;
            })}
          </span>
          <h3 className={cn(poster, name, 'mt-5')}>{both.name}</h3>
          <p className="mt-4 text-pretty text-xl leading-snug">{both.text}</p>
          <p className="mt-4 font-medium">{both.price}</p>
          <ul className="mt-6 mb-8 grid gap-3 text-lg">
            {both.gets.map((get) => (
              <li key={get} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0" />
                {get}
              </li>
            ))}
          </ul>
          <a href="#contact" className={cn(button, 'bg-(--on-glaze) text-(--glaze)')}>
            {words.ask}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </motion.li>
      </ul>
    </section>
  );
}
