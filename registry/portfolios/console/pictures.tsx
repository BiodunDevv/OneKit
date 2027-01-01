const box = 'size-full';
const round = { rx: 'calc(var(--radius-xl) * 0.7)' };

export function RelayPicture() {
  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="Six jobs in a line, with one running"
      className={box}
    >
      {[24, 72].map((x) => (
        <rect
          key={x}
          x={x}
          y="105"
          width="40"
          height="40"
          style={round}
          className="fill-background stroke-border"
        />
      ))}
      <rect x="132" y="57" width="136" height="136" style={round} className="fill-primary" />
      <path d="M182 97v56l46-28z" className="fill-primary-foreground" />
      {[288, 336].map((x) => (
        <rect
          key={x}
          x={x}
          y="105"
          width="40"
          height="40"
          style={round}
          className="fill-foreground"
        />
      ))}
    </svg>
  );
}

export function PlainlyPicture() {
  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="Two lines of settings become one sentence"
      className={box}
    >
      <rect
        x="36"
        y="48"
        width="150"
        height="44"
        style={round}
        className="fill-background stroke-border"
      />
      <rect x="54" y="66" width="74" height="8" rx="4" className="fill-muted-foreground" />
      <path d="M48 70h126" strokeWidth="3" className="stroke-muted-foreground" />
      <rect x="214" y="48" width="150" height="44" style={round} className="fill-foreground" />
      <rect x="232" y="66" width="96" height="8" rx="4" className="fill-background" />
      <rect x="36" y="124" width="328" height="78" style={round} className="fill-primary" />
      <rect x="60" y="146" width="250" height="10" rx="5" className="fill-primary-foreground" />
      <rect x="60" y="170" width="164" height="10" rx="5" className="fill-primary-foreground" />
    </svg>
  );
}

export function TurnstilePicture() {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label="Five passes, with three left" className={box}>
      {[0, 1, 2, 3, 4].map((index) => (
        <g key={index}>
          <rect
            x={44 + index * 65}
            y="48"
            width="52"
            height="154"
            style={round}
            className={index < 3 ? 'fill-primary' : 'fill-background stroke-border'}
          />
          {index === 3 ? (
            <rect
              x="243"
              y="144"
              width="44"
              height="54"
              style={round}
              className="fill-muted-foreground"
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
}

export function NextupPicture() {
  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="Two weeks of days, with four of them chosen"
      className={box}
    >
      {Array.from({ length: 14 }, (_, index) => {
        const hit = [1, 4, 8, 11].includes(index);
        const x = 36 + (index % 7) * 48;
        const y = index < 7 ? 72 : 130;
        return (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="40"
            height="48"
            style={round}
            className={hit ? 'fill-primary' : 'fill-background stroke-border'}
          />
        );
      })}
    </svg>
  );
}

const rows = 38;
const columns = 58;
const wide = 460 / columns;
const tall = 552 / rows;

function shade(column: number, row: number) {
  const x = (column + 0.5) * wide;
  const y = (row + 0.5) * tall;
  const inside = (cx: number, cy: number, rx: number, ry: number) =>
    ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
  const from = Math.abs(x - 230);
  if (inside(230, 222, 80, 104) && y > 152 + Math.max(0, x - 190) * 0.32) {
    if (Math.abs(y - 214) < 8 && Math.abs(from - 34) < 12) return '#';
    if (Math.abs(y - 276) < 8 && from < 24) return '=';
    return x > 256 ? ':' : '.';
  }
  if (inside(230, 196, 112, 118) || (from < 112 && from > 66 && y > 190 && y < 322)) return '#';
  if (from < 36 && y > 300 && y < 392) return y < 340 ? '=' : ':';
  if (inside(230, 590, 212, 220)) return from < 62 - (y - 370) * 0.8 ? ':' : '+';
  return ' ';
}

export function PortraitPicture({ name }: { name: string }) {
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
            {Array.from({ length: columns }, (_, column) => shade(column, row))
              .join('')
              .replaceAll(' ', '\u00a0')}
          </text>
        ))}
      </g>
    </svg>
  );
}
