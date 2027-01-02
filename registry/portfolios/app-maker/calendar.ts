import type { Release } from './types';

const day = 86_400_000;

export function dateOf(year: number, week: number) {
  const fourth = new Date(Date.UTC(year, 0, 4));
  const monday = fourth.getTime() - ((fourth.getUTCDay() + 6) % 7) * day;
  return new Date(monday + ((week - 1) * 7 + 4) * day);
}

export const sayDate = (year: number, week: number, locale = 'en-GB') =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    dateOf(year, week),
  );

export function monthsOf(releases: Release[], year: number, locale = 'en-GB') {
  const name = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  const months: { name: string; releases: Release[]; total: number; photo?: string }[] = [];
  let total = 0;
  for (const release of releases) {
    const month = name.format(dateOf(year, release.week));
    total++;
    const last = months.at(-1);
    if (last?.name === month) {
      last.releases.push(release);
      last.total = total;
      last.photo ??= release.photo;
    } else months.push({ name: month, releases: [release], total, photo: release.photo });
  }
  return months;
}
