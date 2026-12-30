export interface XYSeries {
  id: string;
  name: string;
  color: string;
  values: readonly (number | null)[];
}

export type XYRow = Omit<XYSeries, 'values'> & { values: (number | null)[] };

export function normalizeXY(
  series: readonly XYSeries[],
  categories: readonly string[],
  { nonnegative = false }: { nonnegative?: boolean } = {},
) {
  const columns: { id: string; source: number }[] = [];
  const seenColumns = new Set<string>();
  categories.forEach((id, source) => {
    if (seenColumns.has(id)) return;
    seenColumns.add(id);
    columns.push({ id, source });
  });
  const seenRows = new Set<string>();
  const rows: XYRow[] = [];
  for (const { values, ...row } of series) {
    if (seenRows.has(row.id)) continue;
    seenRows.add(row.id);
    rows.push({
      ...row,
      values: columns.map(({ source }) => {
        const value = values[source];
        return typeof value === 'number' && Number.isFinite(value) && (!nonnegative || value >= 0)
          ? value
          : null;
      }),
    });
  }
  return { rows, categories: columns.map((column) => column.id) };
}
