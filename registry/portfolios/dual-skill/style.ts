import { Code2, Map as MapIcon, PenTool } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Look } from './types';

export const icons = { design: PenTool, code: Code2, plan: MapIcon };

export const poster =
  'font-[family-name:var(--font-condensed,Anton,Impact,"Arial_Narrow",sans-serif)] font-normal uppercase tracking-normal';

export const pill =
  'group/pill inline-flex h-12 items-center gap-3 rounded-full pr-5 pl-1.5 font-medium text-sm transition-[scale,background-color] duration-200 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 motion-reduce:transition-none';

export const artOf = (look: Look) =>
  ({
    '--line': 'color-mix(in oklab, var(--primary) 5%, black)',
    '--sheet': 'color-mix(in oklab, var(--primary) 4%, white)',
    '--cloth': 'color-mix(in oklab, white 25%, black)',
    '--accent-art': 'var(--primary)',
    '--skin': look.skin,
    '--shade': look.shade,
    '--lips': look.lips,
    '--hair': look.hair,
  }) as CSSProperties;
