export interface Queue {
  waiting: number[];
  held: number | null;
  done: number[];
}

export function take(queue: Queue): Queue {
  const [next, ...waiting] = queue.waiting;
  if (queue.held !== null || next === undefined) return queue;
  return { ...queue, waiting, held: next };
}

export function finish(queue: Queue): Queue {
  if (queue.held === null) return queue;
  return { ...queue, held: null, done: [...queue.done, queue.held] };
}

export function giveBack(queue: Queue): Queue {
  if (queue.held === null) return queue;
  return { ...queue, held: null, waiting: [queue.held, ...queue.waiting] };
}

export type Change =
  | { kind: 'added'; name: string; to: string }
  | { kind: 'removed'; name: string; from: string }
  | { kind: 'changed'; name: string; from: string; to: string };

export function readSettings(text: string) {
  const lines = text.split('\n').map((line) => line.match(/^\s*([^:#]+?)\s*:\s*(.*?)\s*$/));
  return new Map(lines.flatMap((line) => (line ? [[line[1] ?? '', line[2] ?? '']] : [])));
}

export function compare(before: string, after: string): Change[] {
  const old = readSettings(before);
  const now = readSettings(after);
  const changes: Change[] = [];
  for (const [name, from] of old) {
    const to = now.get(name);
    if (to === undefined) changes.push({ kind: 'removed', name, from });
    else if (to !== from) changes.push({ kind: 'changed', name, from, to });
  }
  for (const [name, to] of now) if (!old.has(name)) changes.push({ kind: 'added', name, to });
  return changes;
}

export interface Bucket {
  tokens: number;
  at: number;
}

export function refill(bucket: Bucket, now: number, size: number, every: number): Bucket {
  const earned = Math.max(0, now - bucket.at) / every;
  return { tokens: Math.min(size, bucket.tokens + earned), at: now };
}

export function enter(bucket: Bucket, now: number, size: number, every: number) {
  const full = refill(bucket, now, size, every);
  const allowed = full.tokens >= 1;
  return { allowed, bucket: allowed ? { ...full, tokens: full.tokens - 1 } : full };
}

const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export function readSchedule(text: string) {
  const words = text.toLowerCase();
  const time = words.match(/\bat\s+(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\b/);
  if (!time) return null;
  let hour = Number(time[1]);
  const minute = Number(time[2] ?? 0);
  if (time[3]) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (time[3] === 'pm' ? 12 : 0);
  }
  if (hour > 23 || minute > 59) return null;
  const on = new Set(days.flatMap((day, index) => (words.includes(day) ? [index] : [])));
  if (/\bweekdays?\b/.test(words)) for (const day of [1, 2, 3, 4, 5]) on.add(day);
  if (/\bweekends?\b/.test(words)) for (const day of [0, 6]) on.add(day);
  if (/\b(every|each) day\b|\bdaily\b/.test(words)) for (const day of days.keys()) on.add(day);
  return on.size ? { on, hour, minute } : null;
}

export function nextTimes(text: string, from: Date, count: number): Date[] {
  const plan = readSchedule(text);
  if (!plan) return [];
  const found: Date[] = [];
  for (let day = 0; found.length < count; day++) {
    const date = new Date(from);
    date.setDate(from.getDate() + day);
    date.setHours(plan.hour, plan.minute, 0, 0);
    if (plan.on.has(date.getDay()) && date > from) found.push(date);
  }
  return found;
}
