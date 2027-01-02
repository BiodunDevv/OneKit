import { useId } from 'react';
import { ARC, BAR, COLLAR, CONE, CORNER, DROP, HEIGHT, PLUS, ROUND } from './geometry';
import { round as n } from './math';

function tray(radius: number) {
  const shoulder = COLLAR;
  const dy = shoulder + DROP;
  const dx = Math.sqrt((radius + shoulder) ** 2 - dy ** 2);
  const x = n((dx * radius) / (radius + shoulder)),
    y = n((-dy * radius) / (radius + shoulder));
  const w = BAR.w / 2,
    h = BAR.h - DROP;
  const corner = `A${ROUND} ${ROUND} 0 0 1`;
  return `M${-w + ROUND} -${DROP}H${-n(dx)}A${shoulder} ${shoulder} 0 0 0 ${-x} ${y}A${radius} ${radius} 0 0 1 ${x} ${y}A${shoulder} ${shoulder} 0 0 0 ${n(dx)} ${-DROP}H${w - ROUND}${corner} ${w} ${ROUND - DROP}V${h - ROUND}${corner} ${w - ROUND} ${h}H${-w + ROUND}${corner} ${-w} ${h - ROUND}V${ROUND - DROP}${corner} ${-w + ROUND} ${-DROP}Z`;
}
const closedTray = tray(COLLAR);
const expanded = tray(ARC);

function sweep(turn: number, r: number) {
  if (turn <= 0) return '';
  const angle = Math.min(Math.PI, turn);
  const corner = Math.min(CORNER, (r * angle) / 3);
  const a = angle - Math.asin(corner / (r - corner));
  const edge = Math.sqrt(r * (r - 2 * corner));
  const point = (radius: number, t: number) =>
    `${n(-radius * Math.cos(t))} ${n(-radius * Math.sin(t))}`;
  return `M0 0H${-r}A${r} ${r} 0 0 1 ${point(r, a)}A${corner} ${corner} 0 0 1 ${point(edge, angle)}Z`;
}

export function Surface() {
  const id = useId();
  const url = (key: string) => `url(#${id}-${key})`;
  return (
    <svg
      className="arc-body"
      aria-hidden="true"
      viewBox={`${-BAR.w / 2} ${-ARC} ${BAR.w} ${HEIGHT}`}
    >
      <defs>
        <clipPath id={`${id}-reveal`}>
          <path data-sweep="" />
        </clipPath>
        <clipPath id={`${id}-top`}>
          <rect x={-BAR.w / 2} y={-ARC} width={BAR.w} height={ARC - DROP} />
        </clipPath>
        <clipPath id={`${id}-outline`}>
          <path d={expanded} />
        </clipPath>
      </defs>
      <g clipPath={url('top')} fill="var(--arc-sheet)" stroke="var(--arc-tray)">
        <path data-sheet="" opacity=".45" />
        <path data-sheet="" />
      </g>
      <g data-part="shape">
        <path d={closedTray} fill="var(--arc-tray)" />
        <g clipPath={url('reveal')}>
          <path d={expanded} fill="var(--arc-tray)" />
        </g>
      </g>
      <path data-closed="" data-part="line" d={closedTray} fill="none" stroke="var(--arc-rim)" />
      <g data-opened="" clipPath={url('reveal')}>
        <path d={expanded} fill="var(--arc-tray)" />
        <path data-part="line" d={expanded} fill="none" stroke="var(--arc-rim)" />
      </g>
      <g clipPath={url('outline')}>
        <circle data-wave="" fill="none" stroke="var(--primary)" strokeWidth="5" opacity="0" />
        <g clipPath={url('top')}>
          <path
            data-cone=""
            opacity="0"
            d={`M0 -7L-26 -52Q-36 -71 -13 -74A${CONE} ${CONE} 0 0 1 13 -74Q36 -71 26 -52Z`}
            fill="var(--arc-cone)"
          />
        </g>
      </g>
    </svg>
  );
}

export function surface(root: HTMLElement) {
  const sheets = root.querySelectorAll<SVGPathElement>('[data-sheet]');
  const reveal = root.querySelector('[data-sweep]');
  const cone = root.querySelector<SVGPathElement>('[data-cone]');
  const wave = root.querySelector('[data-wave]');
  return ({
    turn,
    out,
    angle,
    amount,
    press,
    lit,
    power,
  }: {
    turn: number[];
    out: number[];
    angle: number;
    amount: number;
    press: number;
    lit: number;
    power: number;
  }) => {
    sheets.forEach((path, i) => {
      path.setAttribute('d', sweep(turn[i]!, out[i]!));
    });
    reveal?.setAttribute('d', sweep(turn[2]!, out[2]! * 1.6));
    const scale = ((PLUS - 8 + (CONE - PLUS + 8) * amount) / CONE) * (1 - press * 0.05);
    cone?.setAttribute(
      'transform',
      `rotate(${n(90 - (angle * 180) / Math.PI)}) scale(${n(scale)})`,
    );
    cone?.setAttribute('opacity', String(n(amount)));
    wave?.setAttribute('r', String(n(lit)));
    wave?.setAttribute('opacity', String(n(power * 0.4)));
  };
}
