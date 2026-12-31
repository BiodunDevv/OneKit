export const styles = `
.dial-menu {
  --v-ring: color-mix(in oklab, var(--foreground) 8%, var(--background));
  --v-text: var(--foreground);
  --v-muted: var(--muted-foreground);
  --v-scale: color-mix(in oklab, var(--foreground) 35%, var(--background));
  --v-active: var(--primary);
  --v-on-active: var(--primary-foreground);
  position: relative;
  width: min(100%, var(--v-size, 520px));
  aspect-ratio: 1;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.dial-menu svg { display: block; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.dial-menu text { font-family: inherit; }
.dial-menu .v-piece { fill: var(--v-ring); }
.dial-menu .v-hub { fill: var(--v-ring); stroke: var(--v-text); paint-order: stroke; }
.dial-menu .v-ticks { fill: none; stroke: var(--v-scale); stroke-width: 1.25; stroke-linecap: round; }
.dial-menu .v-letter { font-weight: 560; text-anchor: middle; }
.dial-menu .v-ink { fill: var(--mark, var(--v-text)); }
.dial-menu .v-line, .dial-menu .v-cut { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.dial-menu .v-line { stroke: var(--mark, var(--v-text)); }
.dial-menu .v-cut { stroke: var(--behind, var(--v-ring)); }
.dial-menu .v-pill-icon { --mark: var(--v-active); }
.dial-menu .v-value { font-weight: 620; letter-spacing: -0.035em; text-anchor: middle; fill: var(--v-active); }
.dial-menu .v-note { font-weight: 480; text-anchor: middle; fill: var(--v-muted); }
.dial-menu .v-ask { font-size: 21px; font-weight: 560; letter-spacing: -0.015em; text-anchor: middle; fill: var(--v-text); }
.dial-menu .v-name { font-size: 16px; font-weight: 560; fill: var(--v-text); }
.dial-menu .v-key { fill: none; stroke: color-mix(in oklab, var(--v-text) 20%, transparent); stroke-width: 1.2; }
.dial-menu .v-key-text { font-size: 12px; font-weight: 560; text-anchor: middle; fill: var(--v-muted); }
.dial-menu .v-button {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  padding: 0; border: 0; border-radius: 999px; background: none; outline: none; cursor: pointer; touch-action: none;
}
.dial-menu .v-button:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.dial-menu[data-open] { touch-action: none; cursor: pointer; }
.dial-menu[data-open] .v-button { pointer-events: none; }
.dial-menu .v-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); outline: none; }
`;
