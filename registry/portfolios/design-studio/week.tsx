'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { enter } from '../shared/rise';
import { useStill } from '../shared/still';
import { Hello } from './hello';
import { page, title } from './home';
import { Offers } from './offers';
import { Sundial } from './sundial';
import type { DesignStudioContent } from './types';

function Plan({ content }: { content: DesignStudioContent }) {
  const { plan, words } = content;
  const box = useRef<HTMLOListElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.6', 'end 0.6'] });
  const top = useTransform(scrollYProgress, (part) => `${part * 100}%`);
  return (
    <section
      aria-labelledby="plan-title"
      className={`${page} grid gap-x-16 gap-y-12 pt-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:pt-40`}
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 id="plan-title" className={title}>
          {words.plan}
        </h2>
        <p className="mt-4 max-w-sm text-pretty text-lg text-muted-foreground">{words.planAbout}</p>
      </div>
      <ol ref={box} className="relative ps-14 sm:ps-24">
        <li aria-hidden="true" className="absolute inset-y-0 left-5 w-px bg-border sm:left-8">
          <motion.span
            style={{ top: still ? '0%' : top }}
            className="absolute left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--ember-via) sm:size-14"
          />
        </li>
        {plan.map((part) => (
          <li key={part.day} className="py-8 lg:py-14">
            <p className="text-muted-foreground">{part.day}</p>
            <h3 className="mt-1 font-semibold text-3xl tracking-[-0.03em] sm:text-4xl">
              {part.title}
            </h3>
            <p className="mt-3 max-w-md text-pretty text-lg">{part.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Week({ content }: { content: DesignStudioContent }) {
  const { words } = content;
  return (
    <>
      <header className={`${page} pt-12 sm:pt-20`}>
        <h1
          className={`${enter} max-w-4xl text-balance font-semibold text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.97] tracking-[-0.045em]`}
        >
          {words.weekTitle}
        </h1>
        <p className={`${enter} mt-6 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}>
          {words.weekAbout}
        </p>
      </header>
      <Plan content={content} />
      <Offers content={content} />
      <Sundial content={content} className={`${page} pt-32 lg:pt-48`} />
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-32 lg:py-48`}
      />
    </>
  );
}
