import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { Detail } from './detail';

export type Tone = 'quiet' | 'main' | 'ink' | 'tint';
export type Spot = [x: number, y: number, width: number];

export interface Piece {
  view: ReactNode;
  kind: 'desk' | 'phone' | 'plain';
  at: Spot;
  tall?: Spot;
}

const tones: Record<Tone, string> = {
  quiet: 'bg-muted',
  main: 'bg-(--primary)',
  ink: 'bg-(--ink) dark:bg-card',
  tint: 'bg-background before:absolute before:inset-0 before:bg-(--primary)/14',
};

const kinds: Record<Piece['kind'], string> = {
  desk: 'overflow-hidden rounded-[calc(var(--u)*1.5)] shadow-(color:--ink)/25 shadow-2xl outline-1 outline-foreground/12',
  phone: '[&>*]:w-full!',
  plain: 'shadow-(color:--ink)/25 shadow-2xl',
};

export interface ShowcaseProps {
  pieces: Piece[];
  tone?: Tone;
  behind?: ReactNode;
  className?: string;
}

export function Showcase({ pieces, tone = 'quiet', behind, className }: ShowcaseProps) {
  return (
    <div
      data-slot="showcase"
      className={cn(
        'relative isolate size-full overflow-hidden [container-type:size]',
        tones[tone],
        className,
      )}
    >
      <div className="absolute inset-0 translate-x-[var(--aside,0px)] [--u:min(1cqw,1.25cqh)] [@container_(max-aspect-ratio:1/1)]:[--u:min(1cqw,0.8cqh)]">
        {behind}
        {pieces.map(({ view, kind, at, tall = at }, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: the pieces never change places
            key={index}
            style={
              {
                '--x': at[0],
                '--y': at[1],
                '--w': at[2],
                '--tx': tall[0],
                '--ty': tall[1],
                '--tw': tall[2],
              } as CSSProperties
            }
            className={cn(
              'absolute top-[calc(50%+var(--y)*var(--u))] left-[calc(50%+var(--x)*var(--u))] w-[calc(var(--w)*var(--u))] -translate-x-1/2 -translate-y-1/2 [@container_(max-aspect-ratio:1/1)]:top-[calc(50%+var(--ty)*var(--u))] [@container_(max-aspect-ratio:1/1)]:left-[calc(50%+var(--tx)*var(--u))] [@container_(max-aspect-ratio:1/1)]:w-[calc(var(--tw)*var(--u))]',
              kinds[kind],
            )}
          >
            {view}
          </div>
        ))}
      </div>
    </div>
  );
}

const phone = (view: ReactNode, at: Spot, tall?: Spot): Piece => ({
  view,
  kind: 'phone',
  at,
  tall,
});
const desk = (view: ReactNode, at: Spot, tall?: Spot): Piece => ({ view, kind: 'desk', at, tall });

export const front = ({ desk: { view }, phones }: Detail, pick = 0): Piece[] => [
  desk(view, [-4, -4, 88], [20, -22, 132]),
  phone(phones.views[pick], [35, 9, 23], [-15, 21, 45]),
];

export const pair = ({ phones }: Detail, first = 0, second = 1): Piece[] => [
  phone(phones.views[second], [20, 17, 33], [25, 26, 46]),
  phone(phones.views[first], [-20, 9, 33], [-25, 10, 46]),
];

export const trio = ({ phones }: Detail, first = 0, second = 1, third = 2): Piece[] => [
  phone(phones.views[second], [-33, 12, 27], [-44, 14, 44]),
  phone(phones.views[third], [33, 12, 27], [44, 14, 44]),
  phone(phones.views[first], [0, 3, 33], [0, 4, 54]),
];

export const close = ({ desk: { view } }: Detail): Piece[] => [
  desk(view, [18, 17, 120], [58, 20, 190]),
];

export const only = (view: ReactNode, kind: 'desk' | 'phone'): Piece[] => [
  kind === 'phone'
    ? phone(view, [0, 40, 58], [0, 38, 74])
    : desk(view, [22, 20, 126], [58, 20, 190]),
];

export const collage = (views: ReactNode[]): Piece[] =>
  views.map((view, index) => {
    const left = index % 2 === 0;
    const spot: Spot = [left ? -19 : 27, (index < 2 ? -32 : 63) + (left ? 22 : -8), 42];
    return phone(view, [spot[0] * 0.8, spot[1] * 0.75, 33], spot);
  });

export const note = (view: ReactNode): Piece[] => [
  { view, kind: 'plain', at: [0, 0, 78], tall: [0, 0, 88] },
];

export const layers = ({ desk: { view }, phones }: Detail, code: ReactNode): Piece[] => [
  desk(view, [-7, -8, 78], [22, -28, 130]),
  { view: code, kind: 'plain', at: [-26, 23, 44], tall: [-10, 42, 70] },
  phone(phones.views[0], [34, 6, 24], [25, 16, 42]),
];

export const sheet = (
  { desk: { view } }: Detail,
  drawing: ReactNode,
  before: Piece[] = [desk(view, [16, -6, 104], [40, -18, 170])],
): Piece[] => [
  ...before,
  {
    view: (
      <div
        data-part="screen"
        className="aspect-[8/5] overflow-hidden rounded-[calc(var(--u)*2)] outline-1 outline-foreground/12 [&>*]:size-full [&>*]:object-cover"
      >
        {drawing}
      </div>
    ),
    kind: 'plain',
    at: [-20, 12, 50],
    tall: [-6, 30, 78],
  },
];

export const Sun = () => (
  <span
    aria-hidden="true"
    className="absolute bottom-[-26%] left-1/2 aspect-square h-[112%] -translate-x-1/2 rounded-full bg-(--primary)"
  />
);

const stairs =
  'polygon(0 62%,12.5% 62%,12.5% 50%,25% 50%,25% 38%,50% 38%,50% 26%,75% 26%,75% 38%,87.5% 38%,87.5% 50%,100% 50%,100% 100%,0 100%)';

export const Stairs = () => (
  <span
    aria-hidden="true"
    style={{ clipPath: stairs }}
    className="absolute inset-0 bg-(--primary)"
  />
);

export interface SnippetProps {
  file: string;
  lines: string[];
  on?: number[];
  size?: number;
  className?: string;
}

export function Snippet({ file, lines, on, size = 1.35, className }: SnippetProps) {
  return (
    <div
      role="img"
      aria-label={file}
      data-part="screen"
      style={{ fontSize: `calc(var(--u) * ${size})` }}
      className={cn(
        'overflow-hidden rounded-[1.2em] bg-(--ink) py-[1em] text-start font-mono text-(--paper) leading-[1.75] outline-1 outline-(--paper)/15',
        className,
      )}
    >
      <div className="mb-[0.7em] border-(--paper)/15 border-b px-[1.5em] pb-[0.8em] opacity-75">
        {file}
      </div>
      {lines.map((line, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: the lines never change places
          key={index}
          className={cn(
            'whitespace-pre px-[1.5em]',
            on?.includes(index) && 'bg-(--primary) text-(--primary-foreground)',
          )}
        >
          {line || ' '}
        </div>
      ))}
    </div>
  );
}
