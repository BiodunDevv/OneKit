import { type ReactNode, useId } from 'react';

export function Sketch({ label, children }: { label: string; children: ReactNode }) {
  const id = useId();
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 240 160"
      className="block h-auto w-full select-none fill-none stroke-foreground"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="5" />
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
}

export const soft = 'stroke-muted-foreground';
export const solid = 'fill-primary stroke-primary';

export function KinderLetter() {
  return (
    <Sketch label="Sketch of a letter with a heart at the top">
      <path d="M76 16h88v128H76z" />
      <path d="M120 54c-9-9-20-3-15 7 3 6 10 10 15 14 5-4 12-8 15-14 5-10-6-16-15-7z" />
      <path className={soft} d="M90 92h60M90 106h54M90 120h34" />
    </Sketch>
  );
}

export function AskWhy() {
  return (
    <Sketch label="Sketch of a list of reasons, each with an empty circle">
      <path d="M70 22c0-12 20-12 20 0 0 8-10 8-10 17M80 48v1" />
      {[66, 94, 122].map((y) => (
        <g key={y}>
          <circle cx="76" cy={y + 6} r="8" />
          <path className={soft} d={`M96 ${y + 6}h${y === 94 ? 50 : 72}`} />
        </g>
      ))}
    </Sketch>
  );
}

export function ThreeTimes() {
  return (
    <Sketch label="Sketch of three large buttons, the first one filled in">
      <path className={solid} d="M46 22h148v32H46z" />
      <path d="M46 66h148v32H46zM46 110h148v32H46z" />
      <path className={soft} d="M62 82h46M62 126h62" />
    </Sketch>
  );
}

export function BoatMap() {
  return (
    <Sketch label="Sketch of a map with a coast and three boats">
      <path d="M18 20h204v120H18z" />
      <path className={soft} d="M20 62c34-14 40 18 72 8s34-34 66-26 34 12 62 0" />
      {[
        [70, 104],
        [126, 88],
        [176, 112],
      ].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}h26l-6 10h-14zM${(x ?? 0) + 12} ${y}v-14l9 10`} />
      ))}
    </Sketch>
  );
}

export function AnswerSign() {
  return (
    <Sketch label="Sketch of a sign on a post with an arrow">
      <path d="M34 24h172v70H34zM120 94v52M96 146h48" />
      <path className={solid} d="M58 52h60V42l28 17-28 17V66H58z" />
      <path className={soft} d="M162 50h28M162 66h20" />
    </Sketch>
  );
}

export function GoodTicket() {
  return (
    <Sketch label="Sketch of a ticket with a tick on it">
      <path d="M34 42h172v24c-14 0-14 28 0 28v24H34V94c14 0 14-28 0-28z" />
      <path className={soft} d="M150 46v68" strokeDasharray="4 8" />
      <path className="stroke-primary" strokeWidth="6" d="M74 80l16 16 32-34" />
    </Sketch>
  );
}

export function ShortForm() {
  return (
    <Sketch label="Sketch of a form with two boxes">
      <path d="M58 14h124v132H58z" />
      <path className={soft} d="M74 34h44M74 84h56" />
      <path d="M74 44h92v24H74zM74 94h92v24H74z" />
    </Sketch>
  );
}

export function TwoChoices() {
  return (
    <Sketch label="Sketch of two large buttons side by side under one line">
      <path d="M50 34h140" />
      <path className={soft} d="M74 50h92" />
      <path className={solid} d="M28 78h86v50H28z" />
      <path d="M126 78h86v50h-86z" />
      <path className={soft} d="M146 103h46" />
    </Sketch>
  );
}

export function ScanCode() {
  return (
    <Sketch label="Sketch of a square code to scan with a phone">
      <path d="M52 30h100v100H52z" />
      <path d="M64 42h24v24H64zM116 42h24v24h-24zM64 94h24v24H64z" />
      <path className={soft} d="M102 46v20M102 80h36M114 98v20M132 96v10M98 112h4" />
      <path d="M170 56h30v64h-30zM182 112h6" />
    </Sketch>
  );
}

export function FaultWords() {
  return (
    <Sketch label="Sketch of a small display with two lines of words">
      <path d="M30 26h180v108H30z" />
      <path strokeWidth="5" d="M50 54h120M50 78h84" />
      <path className={solid} d="M50 100h56v18H50z" />
    </Sketch>
  );
}

export function DoNotTouch() {
  return (
    <Sketch label="Sketch of a warning triangle above a phone number">
      <path d="M120 18l46 80H74z" />
      <path className="stroke-primary" strokeWidth="6" d="M120 48v22M120 83v1" />
      <path className={soft} d="M72 124h96" strokeWidth="5" />
    </Sketch>
  );
}
