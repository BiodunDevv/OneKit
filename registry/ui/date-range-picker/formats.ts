export type DateFormats = ReturnType<typeof buildFormats>;

const cache = new Map<string, DateFormats>();

function buildFormats(locale: string) {
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' });
  const weekdayLong = format({ weekday: 'long' });
  const weekdayShort = format({ weekday: 'short' });
  return {
    month: format({ month: 'long', year: 'numeric' }),
    monthName: format({ month: 'long' }),
    shortMonthName: format({ month: 'short' }),
    date: format({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
    short: format({ month: 'short', day: 'numeric', year: 'numeric' }),
    shortNoYear: format({ month: 'short', day: 'numeric' }),
    weekdays: Array.from({ length: 7 }, (_, index) => {
      const day = Date.UTC(2026, 0, 4 + index);
      return { long: weekdayLong.format(day), short: weekdayShort.format(day) };
    }),
  };
}

export function dateFormats(locale: string): DateFormats {
  let formats = cache.get(locale);
  if (!formats) {
    formats = buildFormats(locale);
    cache.set(locale, formats);
  }
  return formats;
}
