'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { AuroraHero } from '@/registry/ui/aurora-hero';
import { Foot } from '../shared/foot';
import { Photo } from '../shared/photo';
import { useStill } from '../shared/still';
import { lights, page } from './header';
import { Laptop } from './laptop';
import { closed } from './notebook';
import type { AiLabContent } from './types';

export function End({ content }: { content: AiLabContent }) {
  const { wallpaper, words } = content;
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [time, setTime] = useState<string>();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-45%', '0%']);
  const lid = useTransform(scrollYProgress, [0.35, 1], [0, closed]);
  const opacity = useTransform(scrollYProgress, [0.6, 0.95], [0, 1]);

  useEffect(() => {
    const look = () =>
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    look();
    const timer = setInterval(look, 20_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div ref={box} className="relative -mt-12 overflow-hidden">
      <motion.div style={still ? undefined : { y }} className="motion-safe:will-change-transform">
        <div className="dark relative isolate flex min-h-svh flex-col pt-28 text-foreground">
          <AuroraHero
            aria-hidden="true"
            colors={lights}
            className="absolute inset-0 -z-10 min-h-0"
          />
          <section
            aria-label={words.end.join(' ')}
            className="relative grid flex-1 place-items-center"
          >
            <motion.div
              style={still ? undefined : { opacity }}
              className={`${page} col-start-1 row-start-1 pb-[min(44vw,18rem,34svh)] text-center`}
            >
              <p className="text-balance font-semibold text-[clamp(2.9rem,8.2vw,7rem)] leading-[0.95] tracking-[-0.055em]">
                {words.end.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-6 min-h-7 text-pretty text-lg tabular-nums">
                {time ? words.time.replace('{time}', time) : null}
              </p>
            </motion.div>
            {still ? null : (
              <div
                aria-hidden="true"
                className="absolute bottom-[calc(var(--wide)*0.2)] left-1/2 w-(--wide) -translate-x-1/2 [--wide:min(84vw,38rem,70svh)]"
              >
                <Laptop lid={lid}>
                  <Photo
                    photo={{ ...wallpaper, about: '' }}
                    sizes="46rem"
                    className="absolute inset-0"
                  />
                </Laptop>
              </div>
            )}
          </section>
          <Foot {...content} words={words} className={page} />
        </div>
      </motion.div>
    </div>
  );
}
