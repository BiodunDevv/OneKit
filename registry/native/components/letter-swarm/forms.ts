import type { ISwarmForm } from './types';

const SWARM_FORMS = {
  circle: {
    outline: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  },
  ring: {
    outline:
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Z',
    fillRule: 'evenodd',
  },
  square: {
    outline: 'M3 3h18v18H3Z',
  },
  triangle: {
    outline: 'M12 2 22.5 21H1.5Z',
  },
  diamond: {
    outline: 'M12 1.5 22.5 12 12 22.5 1.5 12Z',
  },
  hexagon: {
    outline: 'M12 1.5 21.1 6.75v10.5L12 22.5 2.9 17.25V6.75Z',
  },
  star: {
    outline:
      'M12 1.6 15.09 7.86 22 8.86l-5 4.87 1.18 6.87L12 17.35l-6.18 3.25L7 13.73l-5-4.87 6.91-1Z',
  },
  heart: {
    outline: 'M12 21S3.5 15.8 3.5 10a4.8 4.8 0 0 1 8.5-3 4.8 4.8 0 0 1 8.5 3c0 5.8-8.5 11-8.5 11Z',
  },
  bolt: {
    outline: 'M13.5 1.5 4 13.5h6l-.5 9 9.5-12h-6l.5-9Z',
  },
  moon: {
    outline: 'M20 14.5A9 9 0 0 1 9.5 4a9 9 0 1 0 10.5 10.5Z',
  },
  plus: {
    outline: 'M9.5 2h5v7.5H22v5h-7.5V22h-5v-7.5H2v-5h7.5Z',
  },
  arrow: {
    outline: 'M12 2 22 12h-5.5v10h-9V12H2Z',
  },
  droplet: {
    outline: 'M12 2.2c4.2 4.6 6.5 8 6.5 11.3a6.5 6.5 0 0 1-13 0c0-3.3 2.3-6.7 6.5-11.3Z',
  },
  eye: {
    outline: [
      'M12 4.5c5.4 0 9.6 4.1 11 7.5-1.4 3.4-5.6 7.5-11 7.5S2.4 15.4 1 12c1.4-3.4 5.6-7.5 11-7.5Zm0 3.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Z',
      'M12 9.6a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Z',
    ],
    fillRule: 'evenodd',
  },
} as const satisfies Record<string, ISwarmForm>;
type TSwarmPreset = keyof typeof SWARM_FORMS;

export type { TSwarmPreset };
export { SWARM_FORMS };
