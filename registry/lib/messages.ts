import { useCallback } from 'react';

export function useMessages<T extends Record<string, string>>(
  _name: string,
  defaults: T,
  labels?: Partial<T>,
) {
  return useCallback(
    (key: keyof T & string, values?: Record<string, string | number>) => {
      const text = labels?.[key] ?? defaults[key] ?? '';
      if (!values) return text;
      return text.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
    },
    [defaults, labels],
  );
}

export const useLocale = (): { locale?: string } => ({});
