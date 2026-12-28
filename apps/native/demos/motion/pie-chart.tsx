import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IPieChartPoint } from '../../../../registry/native/components/pie-chart';
import PieChart from '../../../../registry/native/components/pie-chart';
import { palette } from '../../../../registry/native/styles/colors';
import { ChartFrame, chartText } from './chart-frame';

const PALETTE = [
  palette.hex4da3ff,
  palette.hex1479ff,
  palette.hex0a5fe0,
  palette.hex0b49b8,
  palette.hex0e3596,
];
const SPEND: IPieChartPoint[] = [
  { label: 'Housing', value: 1450 },
  { label: 'Food', value: 620 },
  { label: 'Transport', value: 340 },
  { label: 'Health', value: 210 },
  { label: 'Other', value: 180 },
];
function formatMoney(value: number) {
  return `$${value.toLocaleString('en-US')}`;
}
export default function PieChartScreen() {
  const [selected, setSelected] = useState<number>(-1);
  const total = useMemo(() => SPEND.reduce((sum, point) => sum + point.value, 0), []);
  const point = selected >= 0 ? SPEND[selected] : undefined;
  return (
    <ChartFrame
      title="Spending"
      tag="August"
      value={<Text style={chartText.value}>{formatMoney(point ? point.value : total)}</Text>}
      caption={<Text style={chartText.caption}>{point ? point.label : 'This month'}</Text>}
    >
      <PieChart.Root
        data={SPEND}
        style={styles.chart}
        innerRadius={0.66}
        padAngle={1.5}
        onSliceChange={(_, index) => setSelected(index)}
        onGestureEnd={() => setSelected(-1)}
      >
        <PieChart.Slices colors={PALETTE} inactiveOpacity={0.35} strokeColor={palette.hex141414} />
        <PieChart.Label
          placeholder="of budget"
          placeholderValue="82%"
          labelStyle={styles.labelText}
          valueStyle={styles.valueText}
        />
      </PieChart.Root>

      <View style={styles.rows}>
        {SPEND.map((point, index) => {
          const isActive = index === selected;
          return (
            <Pressable
              key={point.label}
              style={styles.row}
              onPressIn={() => setSelected(index)}
              onPressOut={() => setSelected(-1)}
            >
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: PALETTE[index % PALETTE.length] },
                  selected >= 0 && !isActive && styles.swatchDim,
                ]}
              />
              <Text numberOfLines={1} style={[styles.rowLabel, isActive && styles.rowLabelActive]}>
                {point.label}
              </Text>
              <Text style={styles.rowShare}>{Math.round((point.value / total) * 100)}%</Text>
              <Text style={[styles.rowValue, isActive && styles.rowValueActive]}>
                {formatMoney(point.value)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ChartFrame>
  );
}
const styles = StyleSheet.create({
  chart: {
    height: 210,
    marginTop: 10,
  },
  labelText: {
    color: palette.hex6e6e73,
    fontSize: 12,
  },
  valueText: {
    color: palette.hexfafafa,
    fontSize: 20,
  },
  rows: {
    marginTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.hex242424,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: palette.hex242424,
  },
  swatch: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  swatchDim: {
    opacity: 0.35,
  },
  rowLabel: {
    flex: 1,
    color: palette.hex8a8a8e,
    fontSize: 14,
  },
  rowLabelActive: {
    color: palette.hexfafafa,
  },
  rowShare: {
    color: palette.hex5a5a5f,
    fontSize: 13,
    width: 38,
    textAlign: 'right',
  },
  rowValue: {
    color: palette.hex8a8a8e,
    fontSize: 14,
    fontWeight: '600',
    width: 72,
    textAlign: 'right',
  },
  rowValueActive: {
    color: palette.hexfafafa,
  },
});
