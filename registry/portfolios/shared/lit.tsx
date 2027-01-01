'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useStill } from './still';

function Word({
  text,
  part,
  from,
  to,
}: {
  text: string;
  part: MotionValue<number>;
  from: number;
  to: number;
}) {
  const opacity = useTransform(part, [from, to], [0.14, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

export function Lit({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.85', 'end 0.45'] });
  const all = text.split(' ');
  return (
    <p ref={box} className={className}>
      {still
        ? text
        : all.map((word, index) => (
            <Word
              // biome-ignore lint/suspicious/noArrayIndexKey: the words never change places
              key={index}
              text={word}
              part={scrollYProgress}
              from={index / (all.length + 3)}
              to={(index + 4) / (all.length + 3)}
            />
          ))}
    </p>
  );
}
