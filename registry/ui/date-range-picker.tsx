'use client';

import { useDateRangePickerContext } from '@/registry/ui/date-range-picker/context';

export {
  DateRangePickerCalendar,
  type DateRangePickerCalendarProps,
} from '@/registry/ui/date-range-picker/calendar';
export {
  DateRangePickerClear,
  type DateRangePickerClearProps,
} from '@/registry/ui/date-range-picker/clear';
export {
  DateRangePickerContent,
  type DateRangePickerContentProps,
} from '@/registry/ui/date-range-picker/content';
export {
  DateRangePickerDropdown,
  type DateRangePickerDropdownProps,
} from '@/registry/ui/date-range-picker/dropdown';
export {
  DateRangePickerFooter,
  type DateRangePickerFooterProps,
} from '@/registry/ui/date-range-picker/footer';
export {
  DateRangePickerGrid,
  type DateRangePickerGridProps,
} from '@/registry/ui/date-range-picker/grid';
export {
  DateRangePickerHeader,
  type DateRangePickerHeaderProps,
} from '@/registry/ui/date-range-picker/header';
export {
  type DateRangePickerMessages,
  dateRangePickerMessages,
} from '@/registry/ui/date-range-picker/messages';
export {
  DateRangePickerPreset,
  type DateRangePickerPresetProps,
} from '@/registry/ui/date-range-picker/preset';
export {
  DateRangePickerPresets,
  type DateRangePickerPresetsProps,
} from '@/registry/ui/date-range-picker/presets';
export { DateRangePicker } from '@/registry/ui/date-range-picker/root';
export {
  DateRangePickerSelection,
  type DateRangePickerSelectionProps,
} from '@/registry/ui/date-range-picker/selection';
export {
  DateRangePickerSummary,
  type DateRangePickerSummaryProps,
} from '@/registry/ui/date-range-picker/summary';
export {
  DateRangePickerTrigger,
  type DateRangePickerTriggerProps,
} from '@/registry/ui/date-range-picker/trigger';
export type {
  DateRange,
  DateRangePickerProps,
  DateRangePreset,
} from '@/registry/ui/date-range-picker/types';

export function useDateRangePicker() {
  const ctx = useDateRangePickerContext('useDateRangePicker');
  return {
    value: ctx.value,
    setValue: ctx.change,
    open: ctx.open,
    setOpen: ctx.setOpen,
    month: ctx.month,
    monthPending: ctx.monthPending,
    view: ctx.view,
    label: ctx.label,
    locale: ctx.locale,
    disabled: ctx.disabled,
    selectDate: ctx.select,
    clear: ctx.clear,
    goToMonth: ctx.goToMonth,
    previous: () => !ctx.previousDisabled && ctx.page(-1),
    next: () => !ctx.nextDisabled && ctx.page(1),
    previousDisabled: ctx.previousDisabled,
    nextDisabled: ctx.nextDisabled,
    chooseMonth: () => ctx.openChoices('months'),
    chooseYear: () => ctx.openChoices('years'),
  };
}
