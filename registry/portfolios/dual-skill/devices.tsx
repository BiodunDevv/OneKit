'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { IMac } from '@/registry/ui/imac';
import { useStill } from '../shared/still';
import type { DualProject } from './types';

export function Devices({
  item,
  large,
  className,
}: {
  item: DualProject;
  large?: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 1', 'center 0.55'] });
  const left = useTransform(
    scrollYProgress,
    [0, 1],
    ['translate3d(62%,6%,0) rotate(0deg)', 'translate3d(0%,0%,0) rotate(-5deg)'],
  );
  const right = useTransform(
    scrollYProgress,
    [0, 1],
    ['translate3d(-62%,6%,0) rotate(0deg)', 'translate3d(0%,0%,0) rotate(5deg)'],
  );
  const rise = useTransform(
    scrollYProgress,
    [0, 1],
    ['translate3d(0,9%,0)', 'translate3d(0,0%,0)'],
  );

  if (item.web)
    return (
      <div ref={box} className={cn('mx-auto w-full', large ? 'max-w-5xl' : 'max-w-3xl', className)}>
        <motion.div style={still ? undefined : { transform: rise }}>
          <IMac adjustable={false} defaultHeight={45} className="max-w-none">
            <div className="size-full [&>*]:aspect-[16/9]!">{item.web}</div>
          </IMac>
        </motion.div>
      </div>
    );
  const [one, two, three] = item.app ?? [];
  const phone = large ? 'w-[min(30%,17rem)]' : 'w-[min(30%,13.5rem)]';
  return (
    <div
      ref={box}
      className={cn('flex w-full items-center justify-center gap-[3%] py-4', className)}
    >
      <motion.div style={still ? undefined : { transform: left }} className={phone}>
        {one}
      </motion.div>
      <div className={cn(phone, 'relative z-10 scale-110')}>{two}</div>
      <motion.div style={still ? undefined : { transform: right }} className={phone}>
        {three}
      </motion.div>
    </div>
  );
}
