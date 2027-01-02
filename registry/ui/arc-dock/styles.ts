import { EASE_OUT_CSS } from '@/lib/ease';
import { ARC, BAR, CORNER, DROP, GAP, HEIGHT, PAD, PLUS, TILE } from './geometry';

export const styles = `
@layer components {
.arc {
  container-type: inline-size; pointer-events: none; position: relative;
  --arc-ink: var(--muted-foreground);
  --arc-ink-on: var(--foreground);
  --arc-tray: var(--card);
  --arc-rim: var(--border);
  --arc-tile: color-mix(in oklab, var(--foreground) 5%, var(--card));
  --arc-tile-on: color-mix(in oklab, var(--primary) 16%, var(--card));
  --arc-sheet: color-mix(in oklab, var(--primary) 42%, var(--card));
  --arc-cone: color-mix(in oklab, var(--primary) 20%, var(--card));
  --arc-corner: min(${CORNER}px, var(--radius-2xl, ${CORNER}px));
  min-width: 0; width: 100%; max-width: ${BAR.w}px; aspect-ratio: ${BAR.w}/${HEIGHT};
  display: grid; grid-template-columns: 100%; align-items: end; justify-items: center;
  user-select: none; -webkit-tap-highlight-color: transparent;
}
.dark .arc {
  --arc-tile: color-mix(in oklab, var(--foreground) 8%, var(--card));
  --arc-tile-on: color-mix(in oklab, var(--primary) 26%, var(--card));
  --arc-cone: color-mix(in oklab, var(--primary) 34%, var(--card));
}
.arc button, .arc .arc-tile { text-decoration: none; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; outline: none; touch-action: manipulation; }
.arc svg { display: block; overflow: visible; }

.arc-dock {
  pointer-events: auto; position: relative; box-sizing: border-box; flex: none;
  width: ${BAR.w}px; height: ${BAR.h}px; padding: ${PAD}px;
  display: flex; justify-content: space-between;
  transform-origin: center bottom;
  transform: scale(min(1, tan(atan2(100cqi, ${BAR.w}px))));
}
.arc-body { position: absolute; left: 0; bottom: 0; width: 100%; height: ${HEIGHT}px; pointer-events: none; }
.arc-side { display: flex; gap: ${GAP}px; }

.arc .arc-tile {
  position: relative; display: grid; place-items: center;
  width: ${TILE}px; height: ${TILE}px; border-radius: var(--arc-corner);
  color: var(--arc-ink); background: var(--arc-tile); isolation: isolate;
  transition: color 150ms ${EASE_OUT_CSS}, scale 180ms ${EASE_OUT_CSS};
}
.arc .arc-tile:active { scale: .94; }
.arc-light { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; }
.arc-light i { position: absolute; inset: 0; background: var(--arc-tile-on); transform: translateY(100%); }
.arc-tile svg { position: relative; width: 30px; height: 30px; }
.arc .arc-custom > svg { width: 24px; height: 24px; }
.arc-tools [data-rider] svg { width: 26px; height: 26px; }

.arc .arc-plus {
  position: absolute; z-index: 2; left: calc(50% - ${PLUS}px); top: ${DROP - PLUS}px;
  display: grid; place-items: center;
  width: ${2 * PLUS}px; height: ${2 * PLUS}px; border-radius: 999px; color: var(--primary-foreground);
  background-color: var(--primary);
  transition: scale 180ms ${EASE_OUT_CSS};
}
.arc .arc-plus:active { scale: .93; }
.arc-plus svg { position: relative; width: 28px; height: 28px; }

.arc .arc-tile:focus-visible, .arc .arc-plus:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }

.arc-tools { pointer-events: none; padding: 0; margin: 0; border: 0; min-width: 0; position: absolute; left: calc(50% - ${ARC}px); top: -${ARC - DROP}px; width: ${2 * ARC}px; height: ${ARC - DROP}px; overflow: hidden; }
.arc-tools[aria-hidden="false"] .arc-tool { pointer-events: auto; }
.arc .arc-custom { position: relative; display: grid; place-items: center; }
.arc .arc-tile[aria-current] { color: var(--arc-ink-on); }
.arc .arc-tool { position: absolute; left: 0; top: 0; width: ${2 * ARC}px; height: ${ARC}px; }
@media (hover: hover) and (pointer: fine) {
  .arc .arc-tile:hover { color: var(--arc-ink-on); }
}
.arc-tools [data-rider] { display: grid; place-items: center; width: 26px; height: 26px;
  position: absolute; left: ${ARC - 13}px; top: ${ARC - 13}px; pointer-events: none; color: var(--arc-ink-on); }
.arc-tool:focus-visible + [data-rider] { outline: 2px solid var(--ring); outline-offset: 6px; border-radius: 999px; }

@media (prefers-reduced-motion: reduce) {
  .arc .arc-tile, .arc .arc-plus { transition: none; }
  .arc .arc-tile:active, .arc .arc-plus:active { scale: none; }
}
}
`;
