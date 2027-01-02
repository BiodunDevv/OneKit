'use client';

import { ArrowDown, ArrowLeft, ArrowRight, Undo2, WandSparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type ElementType, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { useStill } from '../shared/still';
import { Cutout } from './cutout';
import type { CaseStudyContent } from './types';

export const weekOf = (time: number) => Math.floor((time / 86_400_000 + 3) / 7);

const turn =
  'grid size-11 place-items-center rounded-full border border-current/35 transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2';
const tilts = [-4, 3, -2.5, 5, -5, 2.5, -3, 4];
const drops = [0, 9, -5, 12, 3, -7, 8, -3];
const rest = { duration: 0 };

export interface WeeklyProps {
  content: CaseStudyContent;
  link: ElementType;
}

export function Weekly({ content, link: Link }: WeeklyProps) {
  const { messages, words } = content.weekly;
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(false);
  const [ready, setReady] = useState(false);
  const still = useStill();
  const now = messages[at];

  useEffect(() => {
    setAt(weekOf(Date.now()) % messages.length);
    setReady(true);
  }, [messages.length]);
  if (!now) return null;

  const move = (by: number) => {
    setAt((at + by + messages.length) % messages.length);
    setRight(false);
  };
  const shown = right ? now.good : now.bad;

  return (
    <section aria-labelledby="weekly-title">
      <Cutout
        fitHeader
        className={cn(
          'relative isolate transition-colors duration-300',
          right ? 'text-primary-foreground' : 'text-foreground',
        )}
        notch={
          <Button type="button" size="lg" onClick={() => setRight(!right)} className="min-w-44">
            {right ? (
              <Undo2 aria-hidden="true" className="size-4" />
            ) : (
              <WandSparkles aria-hidden="true" className="size-4" />
            )}
            {right ? words.undo : words.action}
          </Button>
        }
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-(--primary)"
          initial={false}
          animate={{ clipPath: `circle(${right ? 150 : 0}% at 92% 100%)` }}
          transition={still ? rest : { duration: right ? 0.8 : 0.45, ease: [0.65, 0, 0.2, 1] }}
        />
        <div className="mx-auto flex min-h-[min(70rem,calc(100dvh-3.75rem))] w-full max-w-[78rem] flex-col px-5 pt-10 pb-20 sm:min-h-[min(70rem,calc(100dvh-4.5rem))] sm:px-4 sm:pt-16 sm:pb-8">
          <header className="flex flex-wrap items-start justify-between gap-x-16 gap-y-5">
            <div className="max-w-xl">
              <p className="font-medium">{content.role}</p>
              <h1 className="mt-2 text-balance font-semibold text-3xl leading-tight tracking-tight sm:text-4xl">
                {content.headline}
              </h1>
            </div>
            <div className="max-w-64">
              <h2 id="weekly-title" className="font-medium">
                {words.title}
              </h2>
              <p className="mt-2 text-pretty">{words.text}</p>
            </div>
          </header>

          <div className={cn('my-auto py-7 sm:py-10', !ready && 'invisible')}>
            <p aria-live="polite" className="sr-only">
              <span>{`${now.where}, ${right ? words.after : words.before}: `}</span>
              <span>{shown}</span>
            </p>
            <p aria-hidden="true" className="mb-5 font-medium text-lg">
              {now.where}
              {right ? <del className="ms-3 opacity-80">{now.bad}</del> : null}
            </p>
            <div className="grid *:col-start-1 *:row-start-1 max-sm:min-h-[6.9rem]">
              <AnimatePresence initial={false}>
                {ready ? (
                  <motion.p
                    key={`${at}-${right}`}
                    aria-hidden="true"
                    initial="away"
                    animate="here"
                    exit="gone"
                    className={cn(
                      'font-semibold tracking-tight',
                      right
                        ? 'max-w-6xl text-3xl leading-[1.12] sm:text-6xl xl:text-7xl'
                        : 'text-[clamp(3rem,10vw,8.5rem)] leading-[1.15] sm:leading-[1.06]',
                    )}
                  >
                    {shown.split(' ').map((word, index) => {
                      const tilt = tilts[(index + at) % tilts.length] ?? 0;
                      const drop = drops[(index + at) % drops.length] ?? 0;
                      return (
                        <motion.span
                          // biome-ignore lint/suspicious/noArrayIndexKey: the same word can come twice
                          key={index}
                          className="me-[0.24em] inline-block"
                          variants={{
                            away: still
                              ? { opacity: 0, rotate: right ? 0 : tilt, y: right ? 0 : drop }
                              : {
                                  opacity: 0,
                                  rotate: right ? tilt : tilt * 3,
                                  y: right ? 44 : -70,
                                },
                            here: {
                              opacity: 1,
                              rotate: right ? 0 : tilt,
                              y: right ? 0 : drop,
                              transition: still
                                ? rest
                                : {
                                    type: 'spring',
                                    duration: 0.7,
                                    bounce: right ? 0.1 : 0.42,
                                    delay: (right ? 0.28 : 0.1) + index * 0.045,
                                  },
                            },
                            gone: still
                              ? { opacity: 0, transition: rest }
                              : {
                                  opacity: 0,
                                  rotate: right ? 0 : tilt * 5,
                                  y: right ? -24 : 90,
                                  transition: {
                                    duration: 0.24,
                                    delay: index * 0.02,
                                    ease: 'easeIn',
                                  },
                                },
                          }}
                        >
                          {word}
                        </motion.span>
                      );
                    })}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
            <p
              aria-hidden={!right}
              className={cn(
                'mt-5 max-w-xl text-pretty text-lg transition-opacity duration-300 sm:text-xl',
                right ? 'opacity-100 delay-500' : 'invisible opacity-0',
              )}
            >
              {now.why}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label={words.previous}
              onClick={() => move(-1)}
              className={turn}
            >
              <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
            </button>
            <button type="button" aria-label={words.next} onClick={() => move(1)} className={turn}>
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </button>
            <p className="ms-2 me-4 tabular-nums">
              {at + 1} / {messages.length}
            </p>
            <Link
              href="#cases"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-current"
            >
              {content.words.see}
              <ArrowDown aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Cutout>
    </section>
  );
}
