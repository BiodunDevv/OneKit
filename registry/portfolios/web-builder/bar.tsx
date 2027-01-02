const step = (times: number) => `var(--step) * ${times}`;
const drop = (times: number) => `var(--base) + var(--drop) * ${times}`;

const corner = (sign: '' | '100% - ') =>
  [
    [0, 3],
    [1, 3],
    [1, 2],
    [2, 2],
    [2, 1],
    [3, 1],
    [3, 0],
  ].map(([x = 0, y = 0]) => `calc(${sign}${step(x)}) calc(var(--base) - ${step(y)})`);

const tab = (sign: '+' | '-') =>
  [
    [2, 0],
    [2, 1],
    [1, 1],
    [1, 2],
    [0, 2],
  ].map(([x = 0, y = 0]) => `calc(50% ${sign} var(--tab) ${sign} ${step(x)}) calc(${drop(y)})`);

export const barShape = `polygon(0 0, 100% 0, ${[
  ...corner('100% - '),
  ...tab('+'),
  ...tab('-').reverse(),
  ...corner('').reverse(),
].join(', ')})`;

const edge = (fromX: boolean, fromY: boolean) => {
  const points = [
    [0, 3],
    [1, 3],
    [1, 2],
    [2, 2],
    [2, 1],
    [3, 1],
    [3, 0],
  ].map(
    ([x = 0, y = 0]) =>
      `calc(${fromX ? '100% - ' : ''}${step(x)}) calc(${fromY ? '100% - ' : ''}${step(y)})`,
  );
  return fromX === fromY ? points : points.reverse();
};

export const steppedShape = `polygon(${[
  ...edge(false, false),
  ...edge(true, false),
  ...edge(true, true),
  ...edge(false, true),
].join(', ')})`;
