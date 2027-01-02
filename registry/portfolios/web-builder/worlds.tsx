import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Phone } from '../shared/scene';
import { paint } from './paint';
import { Sprite } from './sprite';

type Draw = (wide: number, tall: number) => string[];

const walker = ['.kkk.', 'kkkkk', 'kssss', '.sks.', '.eee.', 'eeeee', '.eee.', '.k.k.'];
const jumper = ['.yyy.', 'yyyyy', 'ykyky', 'yyyyy', '.yyy.', '.k.k.'];
const head = (skin: string, hair: string, shirt: string) => [
  `.${hair.repeat(3)}.`,
  `${hair}${skin.repeat(3)}${hair}`,
  `.${skin.repeat(3)}.`,
  shirt.repeat(5),
  shirt.repeat(5),
];

/** A hill at night. Only what the lantern reaches has a colour. */
export const lantern: Draw = (wide, tall) => {
  const board = paint(wide, tall, 'n');
  const ground = (x: number) =>
    Math.round(tall * 0.78 - Math.floor((x / wide) * 7) * (tall * 0.055));
  const at = Math.round(wide * 0.45);
  const foot = ground(at);
  const near = (x: number, y: number) => Math.hypot(x - at - 5, y - foot + 5);
  for (let x = 0; x < wide; x++)
    for (let y = 0; y < tall; y++) {
      const far = near(x, y);
      if (y >= ground(x)) {
        const grass = y < ground(x) + 2;
        board.box(x, y, 1, 1, far < 15 ? (grass ? 'g' : 't') : far < 22 ? 'd' : 'k');
      } else if (far < 9) board.box(x, y, 1, 1, 'c');
      else if (far < 15) board.box(x, y, 1, 1, 'e');
      else if (far < 21) board.box(x, y, 1, 1, 't');
      else if ((x * 31 + y * 17) % 97 === 0) board.box(x, y, 1, 1, 'i');
    }
  for (const x of [0.08, 0.8, 0.94]) {
    const left = Math.round(wide * x);
    const base = ground(left);
    board.box(left, base - 9, 2, 9, 'k').box(left - 3, base - 14, 8, 7, 'k');
  }
  board.put(at - 4, foot - 8, walker);
  return board
    .box(at + 2, foot - 6, 3, 4, 'y')
    .box(at + 3, foot - 5, 1, 2, 'w')
    .rows();
};

/** Steps in the sky, a flag at the top and one jump to spend. */
export const jump: Draw = (wide, tall) => {
  const board = paint(wide, tall, 'i');
  for (const [x, y, w] of [
    [0.06, 0.14, 12],
    [0.6, 0.24, 14],
    [0.2, 0.46, 9],
  ] as const) {
    const left = Math.round(wide * x);
    const top = Math.round(tall * y);
    board.box(left, top, w, 3, 'w').box(left + 3, top - 2, w - 6, 2, 'w');
  }
  const steps = Math.max(3, Math.round(wide / 16));
  const size = Math.floor(wide / steps);
  for (let index = 0; index < steps; index++) {
    const top = Math.round(tall * (0.82 - (index / steps) * 0.42));
    board.box(index * size, top, size - 4, 3, 'g').box(index * size, top + 3, size - 4, 4, 'd');
    if (index === 1) board.put(index * size + 2, top - 15, jumper);
    if (index === steps - 1)
      board.box(index * size + 5, top - 11, 1, 11, 'k').box(index * size + 6, top - 11, 5, 4, 'e');
    else if (index > 1)
      board.box(index * size + 4, top - 6, 3, 3, 'y').box(index * size + 5, top - 5, 1, 1, 'w');
  }
  return board.box(0, tall - 3, wide, 3, 'b').rows();
};

/** A small ferry with more people than chairs. */
export const ferry: Draw = (wide, tall) => {
  const board = paint(wide, tall, 'b');
  for (let y = 2; y < tall; y += 5)
    for (let x = (y * 3) % 11; x < wide; x += 13) board.box(x, y, 4, 1, 'i');
  const w = Math.min(33, wide - 6);
  const h = Math.min(tall - 14, Math.round(w * 1.15));
  const left = Math.round((wide - w) / 2);
  const top = Math.round((tall - h) / 2);
  board.box(left, top, w, h, 'w').box(left + 3, top - 3, w - 6, h + 6, 'w');
  board.box(left + 2, top, w - 4, h, 's');
  const crowd = [
    ['s', 'k', 'e'],
    ['t', 'k', 'y'],
    ['o', 'd', 'g'],
    ['s', 'e', 'b'],
    ['t', 'd', 'w'],
    ['o', 'k', 'p'],
  ];
  let who = 0;
  for (let y = top + 3; y + 5 < top + h; y += 8)
    for (let x = left + 4; x + 5 < left + w - 2; x += 9) {
      board.box(x - 1, y - 1, 7, 7, 'c');
      if (who % 5 !== 3)
        board.put(x, y, head(...(crowd[who % crowd.length] as [string, string, string])));
      who++;
    }
  return board.rows();
};

function Hud({ start, end, big }: { start: string; end: string; big?: boolean }) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 top-0 flex justify-between font-semibold',
        big ? 'p-[3%] text-[clamp(0.5rem,1.1vw,1rem)]' : 'top-[74px] px-5 text-[19px]',
      )}
    >
      {[start, end].map((text) => (
        <span
          key={text}
          className={cn('bg-(--ink) text-(--paper)', big ? 'px-[1em] py-[0.5em]' : 'px-4 py-2')}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

interface PlayProps {
  draw: Draw;
  label: string;
  hud: [start: string, end: string];
  children?: ReactNode;
}

/** The game on a phone. */
export function Play({ draw, label, hud, children }: PlayProps) {
  return (
    <Phone label={label} className="w-full">
      <div className="absolute inset-0 grid content-start overflow-hidden">
        <Sprite rows={draw(40, 88)} className="w-full" />
      </div>
      <Hud start={hud[0]} end={hud[1]} />
      {children ? (
        <div className="absolute inset-x-5 bottom-8 bg-(--paper) p-5 text-(--ink)">{children}</div>
      ) : null}
    </Phone>
  );
}

/** The game on a computer. */
export function Screen({ draw, label, hud }: PlayProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-part="screen"
      className="relative aspect-[16/10] w-full overflow-hidden"
    >
      <Sprite rows={draw(96, 60)} className="size-full" />
      <Hud big start={hud[0]} end={hud[1]} />
    </div>
  );
}
