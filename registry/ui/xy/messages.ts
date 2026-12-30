import type { useMessages } from '@/lib/messages';

export const xyChartMessages = {
  noData: 'No data',
  missing: 'no data',
  dataCaption: '{label} data',
  category: 'Category',
  total: 'Total',
  series: 'Series',
  seriesValue: '{name} {value}',
  totalValue: 'Total {value}',
};

export type XYChartMessages = typeof xyChartMessages;

export type XYChartT = ReturnType<typeof useMessages<XYChartMessages>>;
