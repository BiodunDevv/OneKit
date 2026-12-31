const lines = (text: string) => text.split('\n');

/** For each line of `a`, the line of `b` it matches, or -1. The longest run of matches wins. */
function matches(a: string[], b: string[]): Int32Array {
  const found = new Int32Array(a.length).fill(-1);
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) {
    found[start] = start;
    start += 1;
  }
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA -= 1;
    endB -= 1;
    found[endA] = endB;
  }
  const width = endB - start + 1;
  const table = new Uint32Array((endA - start + 1) * width);
  const at = (i: number, j: number) => table[(i - start) * width + (j - start)] ?? 0;
  for (let i = endA - 1; i >= start; i -= 1) {
    for (let j = endB - 1; j >= start; j -= 1) {
      table[(i - start) * width + (j - start)] =
        a[i] === b[j] ? at(i + 1, j + 1) + 1 : Math.max(at(i + 1, j), at(i, j + 1));
    }
  }
  for (let i = start, j = start; i < endA && j < endB; ) {
    if (a[i] === b[j]) {
      found[i] = j;
      i += 1;
      j += 1;
    } else if (at(i + 1, j) >= at(i, j + 1)) i += 1;
    else j += 1;
  }
  return found;
}

/**
 * Brings the changes from `base` to `theirs` into `ours`.
 * Undefined when both sides changed the same lines in different ways.
 */
export function merge(base: string, ours: string, theirs: string): string | undefined {
  const from = lines(base);
  const left = lines(ours);
  const right = lines(theirs);
  const inLeft = matches(from, left);
  const inRight = matches(from, right);
  const result: string[] = [];
  let b = 0;
  let l = 0;
  let r = 0;
  while (b < from.length || l < left.length || r < right.length) {
    if (b < from.length && inLeft[b] === l && inRight[b] === r) {
      result.push(from[b] as string);
      b += 1;
      l += 1;
      r += 1;
      continue;
    }
    // Up to the next line all three still share.
    let next = b;
    while (next < from.length && !((inLeft[next] ?? -1) >= l && (inRight[next] ?? -1) >= r))
      next += 1;
    const before = from.slice(b, next).join('\n');
    const endLeft = next < from.length ? (inLeft[next] as number) : left.length;
    const endRight = next < from.length ? (inRight[next] as number) : right.length;
    const mine = left.slice(l, endLeft);
    const new_ = right.slice(r, endRight);
    const same = (part: string[], size: number) =>
      part.length === size && part.join('\n') === before;
    if (same(mine, next - b)) result.push(...new_);
    else if (same(new_, next - b) || mine.join('\n') === new_.join('\n')) result.push(...mine);
    else return undefined;
    b = next;
    l = endLeft;
    r = endRight;
  }
  return result.join('\n');
}

const plain = (text: string) => text.replaceAll('\r\n', '\n');

export type Outcome = 'same' | 'new' | 'updated' | 'merged' | 'kept';

/**
 * What a file should hold after an update. `kept` means both sides changed the same lines,
 * so the person's own file stays as it is.
 */
export function settle(
  base: string | undefined,
  ours: string | undefined,
  theirs: string,
): { outcome: Outcome; text: string } {
  if (ours === undefined) return { outcome: 'new', text: theirs };
  const windows = ours.includes('\r\n');
  const write = (text: string) => (windows ? plain(text).replaceAll('\n', '\r\n') : text);
  const [was, mine, next] = [base === undefined ? base : plain(base), plain(ours), plain(theirs)];
  if (mine === next) return { outcome: 'same', text: ours };
  if (mine === was) return { outcome: 'updated', text: write(next) };
  if (next === was) return { outcome: 'same', text: ours };
  const both = was === undefined ? undefined : merge(was, mine, next);
  return both === undefined
    ? { outcome: 'kept', text: ours }
    : { outcome: 'merged', text: write(both) };
}

/** Stylesheets only gain lines. One that lost any would lose colours the person chose. */
export function settleStyles(
  ours: string | undefined,
  theirs: string,
): { outcome: Outcome; text: string } {
  if (ours === undefined) return { outcome: 'new', text: theirs };
  if (ours === theirs) return { outcome: 'same', text: ours };
  const left = new Map<string, number>();
  const tidy = (text: string) =>
    plain(text)
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  for (const line of tidy(theirs)) left.set(line, (left.get(line) ?? 0) + 1);
  for (const line of tidy(ours)) {
    const count = left.get(line) ?? 0;
    if (!count) return { outcome: 'kept', text: ours };
    left.set(line, count - 1);
  }
  return { outcome: 'updated', text: theirs };
}
