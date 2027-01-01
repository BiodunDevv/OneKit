'use client';

import { ArrowRight } from 'lucide-react';
import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { Photo, type PhotoInfo } from '../shared/photo';
import { useStill } from '../shared/still';
import { type PageProps, Two, title } from './header';

function Column({
  photos,
  place,
  part,
}: {
  photos: PhotoInfo[];
  place: number;
  part: MotionValue<number>;
}) {
  const side = place < 2 ? -1 : 1;
  const far = place === 0 || place === 3 ? 1 : 1.9;
  const y = useTransform(part, [0, 0.42], [place % 2 ? '-34%' : '34%', '0%']);
  const x = useTransform(part, [0.45, 0.92], ['0%', `${side * far * 62}%`]);
  const scale = useTransform(part, [0.45, 0.92], [1, 1.12]);
  return (
    <motion.ul
      style={{ x, y, scale }}
      className={`grid w-[46vw] shrink-0 gap-3 sm:w-[24vw] sm:gap-4 ${place === 0 || place === 3 ? 'max-sm:hidden' : ''}`}
    >
      {photos.map((photo) => (
        <li
          key={photo.src}
          data-part="picture"
          className="h-[32svh] min-h-44 overflow-hidden rounded-2xl bg-muted"
        >
          <Photo photo={photo} sizes="(min-width: 40rem) 26vw, 50vw" />
        </li>
      ))}
    </motion.ul>
  );
}

export function Wall({ content, base, link: Link }: PageProps) {
  const { wall, words } = content;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.6', 'end end'] });
  const opacity = useTransform(scrollYProgress, [0.5, 0.74], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.5, 0.92], [0.92, 1]);
  const columns = [0, 1, 2, 3].map((place) => wall.filter((_, index) => index % 4 === place));
  const text = (
    <>
      <h2 id="wall-title" className={title}>
        <Two text={words.wall} />
      </h2>
      <p className="mt-5 text-pretty text-lg text-muted-foreground">{words.wallAbout}</p>
      <Button asChild size="lg" className="mt-8">
        <Link href={at(base, 'work')}>
          {words.seeWork}
          <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
        </Link>
      </Button>
    </>
  );

  if (still)
    return (
      <section ref={box} aria-labelledby="wall-title" className="overflow-hidden py-24 lg:py-36">
        <ul className="mx-auto grid max-w-[80rem] grid-cols-2 gap-3 px-5 sm:grid-cols-4 sm:px-8">
          {wall.map((photo) => (
            <li key={photo.src} className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Photo photo={photo} sizes="(min-width: 40rem) 20rem, 50vw" />
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-16 max-w-3xl px-5 text-center">{text}</div>
      </section>
    );

  return (
    <section ref={box} aria-labelledby="wall-title" className="relative h-[300svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        <motion.div
          style={{ opacity, scale }}
          className="col-start-1 row-start-1 max-w-[21rem] px-5 text-center sm:max-w-md lg:max-w-2xl"
        >
          {text}
        </motion.div>
        <div className="pointer-events-none relative z-10 col-start-1 row-start-1 flex items-center gap-3 sm:gap-4">
          {columns.map((photos, place) => (
            <Column key={photos[0]?.src} photos={photos} place={place} part={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
