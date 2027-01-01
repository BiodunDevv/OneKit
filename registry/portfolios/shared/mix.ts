export const mix = (one: string, two: string, share: number) =>
  `color-mix(in oklab, var(--${one}) ${Math.round(share)}%, var(--${two}))`;
