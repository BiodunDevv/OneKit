'use client';

import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { enter, Rise } from '../shared/rise';
import { bigCut, Ruled } from './cut';
import { page, serif, Two, title } from './header';
import { Hello } from './hello';
import { Scene } from './scene';
import { Secrets } from './secrets';
import type { SecureDevContent } from './types';

export function Method({ content }: { content: SecureDevContent }) {
  const { promises, steps, words } = content;
  const list = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.55', 'end 0.55'] });
  useMotionValueEvent(scrollYProgress, 'change', (part) =>
    setAt(Math.min(steps.length - 1, Math.floor(part * steps.length))),
  );
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} ${serif} max-w-4xl text-balance text-5xl leading-[1.02] tracking-[-0.035em] sm:text-7xl`}
        >
          <Two text={words.methodTitle} />
        </h1>
        <p className={`${enter} mt-6 max-w-md text-pretty text-lg text-muted-foreground delay-100`}>
          {words.methodAbout}
        </p>
        <div className="mt-14 grid items-start gap-x-20 lg:mt-20 lg:grid-cols-2">
          <div aria-hidden="true" className="sticky top-24 max-lg:hidden">
            <div className={`${bigCut} relative h-[min(72svh,40rem)]`}>
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  style={{ clipPath: `inset(0 0 0 ${index <= at ? 0 : 100}%)` }}
                  className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
                >
                  <Scene name={step.scene} wide={560} tall={600} />
                </div>
              ))}
            </div>
            <div className="mt-5 h-1 bg-border">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full origin-left bg-primary"
              />
            </div>
          </div>
          <ol ref={list}>
            {steps.map((step, index) => (
              <li
                key={step.id}
                className="border-border py-10 not-first:border-t lg:flex lg:min-h-[62svh] lg:flex-col lg:justify-center lg:not-first:border-t-0"
              >
                <div className={`${bigCut} mb-7 aspect-[3/2] lg:hidden`}>
                  <Scene name={step.scene} wide={480} tall={320} />
                </div>
                <div
                  className={cn(
                    'transition-opacity duration-500',
                    index !== at && 'lg:motion-safe:opacity-45',
                  )}
                >
                  <h2 className={title}>{step.title}</h2>
                  <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed">{step.text}</p>
                  <p className="mt-6 flex max-w-md gap-3">
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-primary" />
                    <span>
                      <span className="text-muted-foreground">{words.gets}</span> {step.gets}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section aria-labelledby="promises-title" className={`${page} py-20 lg:py-32`}>
        <h2 id="promises-title" className={title}>
          {words.promises}
        </h2>
        <Ruled className="mt-10">
          <ul className="grid sm:grid-cols-2">
            {promises.map((item, index) => (
              <li
                key={item.title}
                className={cn(
                  'border-border p-6 sm:p-10',
                  index && 'max-sm:border-t',
                  index > 1 && 'sm:border-t',
                  index % 2 && 'sm:border-s',
                )}
              >
                <Rise delay={(index % 2) * 90}>
                  <h3 className={`${serif} text-2xl tracking-tight sm:text-3xl`}>{item.title}</h3>
                  <p className="mt-2 max-w-sm text-pretty text-lg text-muted-foreground">
                    {item.text}
                  </p>
                </Rise>
              </li>
            ))}
          </ul>
        </Ruled>
      </section>
      <section aria-labelledby="questions-title" className={page}>
        <Secrets content={content} />
      </section>
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-20 lg:py-32`}
      />
    </>
  );
}
