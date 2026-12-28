import type { CSSProperties } from 'react';

export const TEXT_SHIMMER_KEYFRAMES =
  '@keyframes onekit-text-shimmer{from{background-position:200% 0}to{background-position:-200% 0}}' +
  '@media (prefers-reduced-motion: reduce){.onekit-text-shimmer{animation:none !important}}';

export const TEXT_SHIMMER_CLASS_NAME =
  'onekit-text-shimmer bg-[length:200%_100%] bg-clip-text text-transparent bg-[linear-gradient(110deg,var(--muted-foreground)_30%,var(--foreground)_50%,var(--muted-foreground)_70%)]';

export const TEXT_SHIMMER_HIGHLIGHT_CLASS_NAME =
  'onekit-text-shimmer bg-[length:200%_100%] bg-clip-text text-transparent bg-[linear-gradient(110deg,transparent_30%,var(--foreground)_50%,transparent_70%)]';

export function textShimmerStyle(duration: number): CSSProperties {
  return {
    animation: `onekit-text-shimmer ${duration}s linear infinite`,
  };
}
