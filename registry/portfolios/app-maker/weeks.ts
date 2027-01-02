import type { Release } from './types';

/** One release a week for a whole year. The apps take turns. */
export function weekly(notes: Record<string, string[]>, first: Record<string, number>): Release[] {
  const order = Object.keys(notes);
  return Array.from({ length: 52 }, (_, index) => {
    const app = order[index % order.length] as string;
    const turn = Math.floor(index / order.length);
    return {
      week: index + 1,
      app,
      version: `${(first[app] ?? 1) + Math.floor(turn / 5)}.${turn % 5}`,
      text: notes[app]?.[turn] ?? '',
    };
  });
}

export const list = (...items: [number, string, string, string, string?][]): Release[] =>
  items.map(([week, app, version, text, photo]) => ({ week, app, version, text, photo }));
