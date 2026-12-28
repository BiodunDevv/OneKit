'use client';

import { useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useMessages } from '@/lib/messages';
import { useHoverCapable } from '@/lib/use-hover-capable';
import { type XYChartMessages, xyChartMessages } from '../xy/messages';
import { normalizeXY, type XYSeries } from '../xy/model';
import type { XYCurve } from '../xy/path';
import { niceDomain } from '../xy/scale';
import { useControllable, useInspection } from '../xy/use-inspection';

export const lineChartMessages = {
  label: 'Line chart',
  loading: 'Loading data',
  loadingStatus: 'Loading',
  inspect: '{label}: inspect values',
};

export type LineChartMessages = typeof lineChartMessages;

export interface LineChartProps extends Omit<ComponentProps<'section'>, 'children'> {
  series: readonly XYSeries[];
  categories: readonly string[];
  variant?: 'line' | 'area';
  curve?: XYCurve;
  domain?: readonly [number, number];
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string | null) => void;
  hiddenSeries?: readonly string[];
  defaultHiddenSeries?: readonly string[];
  onHiddenSeriesChange?: (ids: readonly string[]) => void;
  formatValue?: (value: number) => string;
  formatTick?: (value: number) => string;
  label?: string;
  status?: 'ready' | 'loading';
  loadingLabel?: string;
  labels?: Partial<LineChartMessages & XYChartMessages>;
  children?: ReactNode;
}

const number = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const NONE: readonly string[] = [];

export function useLineChartModel({
  series,
  categories,
  variant = 'line',
  curve = 'monotone',
  domain: fixedDomain,
  activeId,
  defaultActiveId,
  onActiveChange,
  hiddenSeries,
  defaultHiddenSeries = NONE,
  onHiddenSeriesChange,
  formatValue = (value) => number.format(value),
  formatTick = (value) => compact.format(value),
  label,
  status = 'ready',
  loadingLabel,
  labels,
}: Omit<LineChartProps, 'children'>) {
  const t = useMessages<LineChartMessages>('lineChart', lineChartMessages, labels);
  const xy = useMessages<XYChartMessages>('xyChart', xyChartMessages, labels);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  const [geometry, setGeometry] = useState({ width: 0, height: 0 });
  const data = useMemo(() => normalizeXY(series, categories), [series, categories]);
  const [hidden, setHidden] = useControllable(
    hiddenSeries,
    defaultHiddenSeries,
    onHiddenSeriesChange,
  );
  const visibleRows = data.rows.filter((row) => !hidden.includes(row.id));
  const [hovered, setHovered] = useState<string | null>(null);
  const highlight = visibleRows.some((row) => row.id === hovered) ? hovered : null;
  const domain = niceDomain(
    visibleRows.flatMap((row) => row.values.filter((value): value is number => value !== null)),
    { includeZero: variant === 'area', fixed: fixedDomain },
  );
  const inspection = useInspection({
    ids: data.categories,
    activeId,
    defaultActiveId,
    onActiveChange,
  });
  return {
    ...data,
    ...inspection,
    visibleRows,
    hidden,
    toggle: (id: string) =>
      setHidden(hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id]),
    highlight,
    setHovered,
    domain,
    variant,
    curve,
    formatValue,
    formatTick,
    label: label ?? t('label'),
    status,
    loading: status === 'loading',
    loadingLabel: loadingLabel ?? t('loading'),
    t,
    xy,
    overlay,
    setOverlay,
    geometry,
    setGeometry,
    reduce: useReducedMotion() ?? false,
    canHover: useHoverCapable(),
  };
}

export type LineChartModel = ReturnType<typeof useLineChartModel>;

export const LineChartContext = createContext<LineChartModel | null>(null);

export function useLineChart() {
  const context = useContext(LineChartContext);
  if (!context) throw new Error('Line chart parts must be rendered inside LineChart.');
  return context;
}
