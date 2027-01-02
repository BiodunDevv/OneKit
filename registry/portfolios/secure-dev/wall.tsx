'use client';

import { ArrowRight } from 'lucide-react';
import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { between, ease } from '../shared/stage';
import { useStill } from '../shared/still';
import { bigCut, cutButton } from './cut';
import { type PageProps, page, Two, title } from './header';
import { Scene } from './scene';
import type { SceneName } from './scenes';

function Column({
  side,
  now,
  views,
}: {
  side: -1 | 0 | 1;
  now: MotionValue<number>;
  views: SceneName[];
}) {
  const run = useTransform(now, (part) => {
    const along = between(0, 0.66)(part);
    return side ? -80 + along * 88 : 96 - along * 88;
  });
  const y = useTransform(run, (value) => `${value}svh`);
  const x = useTransform(now, (part) => `${side * ease(between(0.56, 0.96)(part)) * 92}%`);
  return (
    <motion.div style={{ x, y }} className="grid auto-rows-max gap-3 sm:gap-5">
      {views.map((view) => (
        <div key={view} className={`${bigCut} aspect-[5/6] w-full`}>
          <Scene name={view} />
        </div>
      ))}
    </motion.div>
  );
}

export function Wall({ content, base, link: Link }: PageProps) {
  const { wall, words } = content;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, (part) => 1 + ease(between(0.56, 0.96)(part)) * 0.85);
  const opacity = useTransform(scrollYProgress, [0.84, 0.97], [1, 0]);
  const shown = useTransform(scrollYProgress, [0.7, 0.82], [0, 1]);
  const lift = useTransform(scrollYProgress, [0.7, 0.82], [18, 0]);
  const words3 = (
    <h2 id="wall-title" className={`${title} max-w-2xl sm:text-6xl`}>
      <Two text={words.wall} />
    </h2>
  );
  const action = (
    <Button asChild size="lg" className={cutButton}>
      <Link href={at(base, 'method')}>
        {words.wallAction}
        <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
      </Link>
    </Button>
  );
  const columns = [0, 1, 2].map((column) => wall.filter((_, index) => index % 3 === column));

  if (still)
    return (
      <section
        aria-labelledby="wall-title"
        className={`${page} grid justify-items-center gap-8 py-24 text-center`}
      >
        {words3}
        {action}
        <div className="grid w-full grid-cols-3 gap-4">
          {wall.slice(0, 3).map((view) => (
            <div key={view} className={`${bigCut} aspect-[5/6]`}>
              <Scene name={view} />
            </div>
          ))}
        </div>
      </section>
    );

  return (
    <section ref={box} aria-labelledby="wall-title" className="relative h-[430svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ scale, opacity }}
          className="absolute inset-y-0 left-1/2 grid w-[max(150vw,26rem)] sm:w-[min(94vw,58rem,88svh)] -translate-x-1/2 grid-cols-3 content-start gap-3 sm:gap-5"
        >
          {columns.map((views, column) => (
            <Column
              key={views[0]}
              side={(column - 1) as -1 | 0 | 1}
              now={scrollYProgress}
              views={views}
            />
          ))}
        </motion.div>
        <div className="relative grid justify-items-center px-5 text-center">
          <div className={`${bigCut} bg-background px-6 py-7 sm:px-12 sm:py-9`}>{words3}</div>
          <motion.div style={{ opacity: shown, y: lift }} className="absolute top-full mt-2">
            {action}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
