import type { useMessages } from '@/lib/messages';

export const multiSelectMessages = {
  valuePlaceholder: 'Select options',
  removeValue: 'Remove {label}',
  inputLabel: 'Search options',
  inputPlaceholder: 'Search…',
  listLabel: 'Options',
  empty: 'No options found.',
};

export type MultiSelectMessages = typeof multiSelectMessages;

export type MultiSelectTranslate = ReturnType<typeof useMessages<MultiSelectMessages>>;
