'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { enter } from '../shared/rise';
import { between, ease } from '../shared/stage';
import { useStill } from '../shared/still';
import type { PageProps } from './header';
import { Desktop, Laptop } from './laptop';
import { closed } from './notebook';
import { Sky } from './sky';

const wide = 'mx-auto w-[min(92vw,58rem,98svh)]';

export function Hero({ content, base, link: Link }: PageProps) {
  const { words } = content;
  const [quiet, loud] = content.headline;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const lid = useTransform(
    scrollYProgress,
    (part) => closed * (1 - ease(between(0.04, 0.62)(part))),
  );
  const y = useTransform(scrollYProgress, [0, 0.62], ['-13%', '-9%']);
  const scale = useTransform(scrollYProgress, [0, 0.62], [0.74, 1]);
  const lift = useTransform(scrollYProgress, [0, 0.4], ['0svh', '-26svh']);
  const opacity = useTransform(scrollYProgress, [0.08, 0.3], [1, 0]);
  const visibility = useTransform(scrollYProgress, (part) => (part > 0.3 ? 'hidden' : 'visible'));
  const nameY = useTransform(scrollYProgress, [0.28, 0.72], ['95%', '0%']);
  const nameOn = useTransform(scrollYProgress, [0.28, 0.5], [0, 1]);
  const fast = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  const text = (
    <div className="mx-auto max-w-4xl px-5 text-center">
      <h1
        className={`${enter} text-balance font-semibold text-[clamp(2.9rem,8.2vw,7rem)] leading-[0.95] tracking-[-0.055em]`}
      >
        {quiet} {loud}
      </h1>
      <p className={`${enter} mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed delay-100`}>
        {content.intro}
      </p>
      <div className={`${enter} mt-8 flex flex-wrap justify-center gap-3 delay-200`}>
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
    </div>
  );

  if (still)
    return (
      <Sky className="pt-40 pb-16">
        {text}
        <section aria-label={words.laptop} className={`${wide} mt-20`}>
          <Laptop>
            <Desktop content={content} />
          </Laptop>
        </section>
      </Sky>
    );

  return (
    <section
      ref={box}
      className="relative h-[280svh]"
      onFocusCapture={(event) => {
        const node = box.current;
        if (!node || !(event.target as HTMLElement).closest('[data-laptop]')) return;
        const open = node.offsetTop + node.offsetHeight - innerHeight;
        if (scrollY < open - innerHeight * 0.5) scrollTo({ top: open, behavior: 'instant' });
      }}
    >
      <Sky fast={fast} className="sticky top-0 h-svh">
        <motion.div
          style={{ y: lift, opacity, visibility }}
          className="absolute inset-x-0 top-0 bottom-[20svh] z-10 grid place-items-center pt-20"
        >
          {text}
        </motion.div>
        <motion.section
          aria-label={words.laptop}
          data-laptop=""
          style={{ scale, y }}
          className="pointer-events-none absolute inset-x-0 bottom-[1svh] origin-bottom max-sm:bottom-[14svh]"
        >
          <div className={`${wide} @container relative [&_button]:pointer-events-auto`}>
            <motion.p
              aria-hidden="true"
              style={{ y: nameY, opacity: nameOn }}
              className="absolute inset-x-0 bottom-[calc(100%-2.6cqw)] whitespace-nowrap text-center font-semibold text-[13cqw] text-[color-mix(in_oklab,var(--primary)_70%,var(--foreground))] leading-none tracking-[-0.06em]"
            >
              {content.name}
            </motion.p>
            <Laptop lid={lid}>
              <Desktop content={content} />
            </Laptop>
          </div>
        </motion.section>
      </Sky>
    </section>
  );
}
