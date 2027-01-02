export interface Sign {
  title: string;
  text: string;
}

export function siteOf(address: string): string {
  const rest = address
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '');
  const host = (rest.split(/[/?#]/)[0] ?? '').split('@').at(-1)?.split(':')[0] ?? '';
  if (/^[\d.]+$/.test(host)) return host;
  return host.split('.').slice(-2).join('.');
}

export function signs(address: string): Sign[] {
  const text = address.trim().toLowerCase();
  const rest = text.replace(/^[a-z]+:\/\//, '');
  const before = rest.split(/[/?#]/)[0] ?? '';
  const host = before.split('@').at(-1) ?? '';
  const parts = host.split('.');
  const found: Sign[] = [];
  if (!host.includes('.')) return found;
  if (text.startsWith('http://'))
    found.push({
      title: 'Nothing is sealed',
      text: 'It starts with http, so others can read along.',
    });
  if (before.includes('@'))
    found.push({ title: 'There is an @ in it', text: 'Everything before the @ is only for show.' });
  if (/^[\d.:]+$/.test(host))
    found.push({ title: 'It is only numbers', text: 'A shop or a bank would have a name.' });
  else if (parts.length > 3)
    found.push({
      title: 'The name you know is in the wrong place',
      text: 'Only the end of it counts.',
    });
  if (/[a-z][01][a-z]|[a-z][01]\./.test(host))
    found.push({
      title: 'A number stands in for a letter',
      text: 'Look at the 0 and the 1 again.',
    });
  if (host.includes('xn--') || /[^\x20-\x7e]/.test(host))
    found.push({ title: 'Letters from another alphabet', text: 'They look the same and are not.' });
  if ((host.match(/-/g) ?? []).length > 1)
    found.push({ title: 'Too many dashes', text: 'Real names are seldom glued together.' });
  return found;
}

const sizes: [RegExp, number][] = [
  [/[a-z]/, 26],
  [/[A-Z]/, 26],
  [/\d/, 10],
  [/[^a-zA-Z\d]/, 33],
];

export function secondsFor(text: string): number {
  const pool = sizes.reduce((sum, [kind, size]) => sum + (kind.test(text) ? size : 0), 0);
  return pool ** text.length / 1e10;
}

const spans: [number, string][] = [
  [60, 'second'],
  [60, 'minute'],
  [24, 'hour'],
  [365, 'day'],
];

export function inWords(seconds: number): string {
  if (seconds < 1) return 'less than a second';
  let left = seconds;
  for (const [size, name] of spans) {
    if (left < size) {
      const count = Math.floor(left);
      return `${count} ${name}${count === 1 ? '' : 's'}`;
    }
    left /= size;
  }
  if (left < 1000) return `${Math.floor(left)} year${Math.floor(left) === 1 ? '' : 's'}`;
  return left < 1e6 ? 'thousands of years' : 'longer than we have';
}

const mark = (text: string) => {
  let value = 2166136261;
  for (let index = 0; index < text.length; index++)
    value = Math.imul(value ^ text.charCodeAt(index), 16777619);
  return (value >>> 0).toString(16).padStart(8, '0');
};

export function chain(lines: string[]): string[] {
  const marks: string[] = [];
  for (const line of lines) marks.push(mark(`${marks.at(-1) ?? 'start'}|${line}`));
  return marks;
}

export const broken = (lines: string[], marks: string[]) =>
  chain(lines).findIndex((value, index) => value !== marks[index]);

export type Job = 'baker' | 'till' | 'books';

export const doors: Record<Job, string[]> = {
  baker: ['Kitchen', 'Cold store'],
  till: ['Shop', 'Till'],
  books: ['Office', 'Till', 'Wages'],
};

export const opens = (jobs: Job[]) => new Set(jobs.flatMap((job) => doors[job]));
