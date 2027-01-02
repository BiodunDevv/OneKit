import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import { only, Showcase, type Tone } from '../shared/showcase';

export const centred = (view: ReactNode, tone: Tone) => (
  <Showcase tone={tone} pieces={[{ view, kind: 'plain', at: [13, 11, 98], tall: [16, 8, 104] }]} />
);

export const phone = ({ phones }: Detail, at: number, tone: Tone) => (
  <Showcase tone={tone} pieces={only(phones.views[at], 'phone')} />
);

export const desk = ({ desk: { view } }: Detail, tone: Tone) => (
  <Showcase tone={tone} pieces={only(view, 'desk')} />
);
