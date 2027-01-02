export type Way = 'one' | 'half' | 'set' | 'rows' | 'page' | 'window' | 'six' | 'five' | 'four';

const size = 20_000;
const looks = 500;
const nameOf = (index: number) => `guest-${String(index * 7).padStart(6, '0')}`;

type Lookup = 'one' | 'half' | 'set';

function timed(work: () => number): { time: number; found: number } {
  let rounds = 0;
  let found = 0;
  const start = performance.now();
  do {
    found = work();
    rounds += 1;
  } while (performance.now() - start < 20);
  return { time: (performance.now() - start) / rounds, found };
}

const shown = { rows: 5_000, page: 500, window: 20 };

function draw(rows: number): number {
  const list = document.createElement('ul');
  list.innerHTML = Array.from(
    { length: rows },
    (_, index) => `<li><b>${nameOf(index)}</b><span>${index}</span></li>`,
  ).join('');
  return list.childElementCount;
}

const digits = { six: 6, five: 5, four: 4 };

const scramble = (text: string) => {
  let value = 2166136261;
  for (let index = 0; index < text.length; index++)
    value = Math.imul(value ^ text.charCodeAt(index), 16777619);
  return value >>> 0;
};

function guess(length: number): number {
  const count = 10 ** length;
  const goal = scramble('9'.repeat(length));
  for (let code = 0; code < count; code++) {
    const text = String(code).padStart(length, '0');
    if (scramble(text) === goal && code === count - 1) return code + 1;
  }
  return 0;
}

export function measure(way: Way): { time: number; found: number } {
  if (way === 'rows' || way === 'page' || way === 'window') return timed(() => draw(shown[way]));
  if (way === 'six' || way === 'five' || way === 'four') return timed(() => guess(digits[way]));
  return look(way);
}

function look(way: Lookup): { time: number; found: number } {
  const list = Array.from({ length: size }, (_, index) => nameOf(index));
  const wanted = Array.from({ length: looks }, (_, index) => nameOf((index * 7919) % size));
  const set = new Set(list);
  const ways: Record<Lookup, (name: string) => boolean> = {
    one: (name) => list.some((item) => item === name),
    half: (name) => {
      let low = 0;
      let high = list.length - 1;
      while (low <= high) {
        const middle = (low + high) >> 1;
        const item = list[middle] ?? '';
        if (item === name) return true;
        if (item < name) low = middle + 1;
        else high = middle - 1;
      }
      return false;
    },
    set: (name) => set.has(name),
  };
  const find = ways[way];
  return timed(() => wanted.filter(find).length);
}
