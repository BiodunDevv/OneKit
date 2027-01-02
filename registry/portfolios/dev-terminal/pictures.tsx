const box = 'size-full';

const rows = 38;
const columns = 58;
const wide = 460 / columns;
const tall = 552 / rows;

export type Look = 'long' | 'curls' | 'short';

function shade(column: number, row: number, look: Look) {
  const x = (column + 0.5) * wide;
  const y = (row + 0.5) * tall;
  const inside = (cx: number, cy: number, rx: number, ry: number) =>
    ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
  const from = Math.abs(x - 230);
  if (inside(230, 222, 80, 104) && y > 152 + Math.max(0, x - 190) * 0.32) {
    if (Math.abs(y - 214) < 8 && Math.abs(from - 34) < 12) return '#';
    if (Math.abs(y - 276) < 8 && from < 24) return '=';
    if (look === 'curls' && Math.abs(Math.hypot(from - 34, y - 214) - 24) < 5) return '#';
    if (look === 'short' && y > 262 && ((x - 230) / 74) ** 2 + ((y - 262) / 62) ** 2 > 0.5)
      return '+';
    return x > 256 ? ':' : '.';
  }
  const hair: Record<Look, boolean> = {
    long: inside(230, 196, 112, 118) || (from < 112 && from > 66 && y > 190 && y < 322),
    curls:
      y < 236 &&
      Math.hypot(x - 230, y - 176) < 112 + 10 * Math.sin(Math.atan2(y - 176, x - 230) * 11),
    short: y < 214 && inside(230, 190, 92, 94),
  };
  if (hair[look]) return '#';
  if (from < 36 && y > 300 && y < 392) return y < 340 ? '=' : ':';
  if (inside(230, 590, 212, 220)) return from < 62 - (y - 370) * 0.8 ? ':' : '+';
  return ' ';
}

export function PortraitPicture({ name, look = 'long' }: { name: string; look?: Look }) {
  return (
    <svg viewBox="0 0 460 552" role="img" aria-label={`${name}, drawn in letters`} className={box}>
      <g className="fill-foreground font-mono" fontSize="13.2" fontWeight="600">
        {Array.from({ length: rows }, (_, row) => (
          <text
            // biome-ignore lint/suspicious/noArrayIndexKey: the lines never move
            key={row}
            y={(row + 0.8) * tall}
            textLength="460"
            lengthAdjust="spacing"
          >
            {Array.from({ length: columns }, (_, column) => shade(column, row, look))
              .join('')
              .replaceAll(' ', '\u00a0')}
          </text>
        ))}
      </g>
    </svg>
  );
}
