'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { AuroraHero } from '@/registry/ui/aurora-hero';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { enter } from '../shared/rise';
import { useStill } from '../shared/still';
import { lights, type PageProps } from './header';
import { Desktop, Laptop } from './laptop';

const wide = 'mx-auto w-[min(96vw,66rem,128svh)] max-sm:-ms-[9vw] max-sm:w-[118vw]';

export function Hero({ content, base, link: Link }: PageProps) {
  const { words } = content;
  const [quiet, loud] = content.headline;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const lid = useTransform(scrollYProgress, [0, 0.12, 0.72], [-88, -84, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.72], [0.72, 1]);
  const y = useTransform(scrollYProgress, [0, 0.4], ['0svh', '-34svh']);
  const part = useTransform(scrollYProgress, [0, 0.72], [0, 1]);
  const rise = useMotionTemplate`calc(var(--rise) * ${part})`;
  const opacity = useTransform(scrollYProgress, [0.08, 0.34], [1, 0]);
  const visibility = useTransform(scrollYProgress, (part) => (part > 0.34 ? 'hidden' : 'visible'));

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
      <AuroraHero colors={lights} className="block pt-40 pb-16 text-start">
        {text}
        <section aria-label={words.laptop} className={`${wide} mt-20`}>
          <Laptop>
            <Desktop content={content} />
          </Laptop>
        </section>
      </AuroraHero>
    );

  return (
    <section
      ref={box}
      className="relative h-[270svh]"
      onFocusCapture={(event) => {
        const node = box.current;
        if (!node || !(event.target as HTMLElement).closest('[data-laptop]')) return;
        const open = node.offsetTop + node.offsetHeight - innerHeight;
        if (scrollY < open - innerHeight * 0.5) scrollTo({ top: open, behavior: 'instant' });
      }}
    >
      <AuroraHero colors={lights} className="sticky top-0 block h-svh min-h-0 text-start">
        <motion.div
          style={{ y, opacity, visibility }}
          className="absolute inset-x-0 top-0 bottom-[16svh] grid place-items-center pt-20"
        >
          {text}
        </motion.div>
        <motion.section
          aria-label={words.laptop}
          data-laptop=""
          style={{ scale, y: rise }}
          className="pointer-events-none absolute inset-x-0 bottom-[9svh] origin-bottom [--rise:-19svh] sm:max-lg:[--rise:-12svh] lg:[--rise:0svh]"
        >
          <div className={`${wide} [&_button]:pointer-events-auto`}>
            <Laptop lid={lid}>
              <Desktop content={content} />
            </Laptop>
          </div>
        </motion.section>
      </AuroraHero>
    </section>
  );
}
