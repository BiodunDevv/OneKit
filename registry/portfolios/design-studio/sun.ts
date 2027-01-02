export const rise = 5.5;
export const set = 20.5;

export function sunAt(hour: number) {
  const along = Math.min(1, Math.max(0, (hour - rise) / (set - rise)));
  return { up: hour > rise && hour < set, along, high: Math.sin(along * Math.PI) };
}

export function clockOf(hour: number) {
  const minutes = Math.round(hour * 60) % 1440;
  const two = (value: number) => String(value).padStart(2, '0');
  return `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`;
}

export const greetingAt = (hour: number, greetings: { from: number; text: string }[]) =>
  (greetings.findLast(({ from }) => hour >= from) ?? greetings.at(-1))?.text ?? '';

export const hourOf = <T extends { from: number }>(hour: number, hours: T[]) =>
  (hours.findLast(({ from }) => hour >= from) ?? hours.at(-1)) as T;
