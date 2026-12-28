import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IRadialChartPoint } from '../../../../registry/native/components/radial-chart';
import RadialChart from '../../../../registry/native/components/radial-chart';
import { palette } from '../../../../registry/native/styles/colors';
import { ChartFrame, chartText } from './chart-frame';

const PALETTE = [palette.hex7c8394, palette.hex8f7be8, palette.hexe0a343, palette.hex3fbf93];
const RINGS: IRadialChartPoint[] = [
  { label: 'Sleep', value: 6.4, max: 8 },
  { label: 'Steps', value: 8200, max: 10000 },
  { label: 'Move', value: 520, max: 600 },
  { label: 'Exercise', value: 34, max: 45 },
];
const UNITS = ['h', '', 'kcal', 'min'];
function formatGoal(point: IRadialChartPoint, index: number) {
  const unit = UNITS[index];
  const value = point.value.toLocaleString('en-US');
  return unit ? `${value} ${unit}` : value;
}
function share(point: IRadialChartPoint) {
  return Math.round((point.value / (point.max ?? 1)) * 100);
}
export default function RadialChartScreen() {
  const [selected, setSelected] = useState<number>(-1);
  const point = selected >= 0 ? RINGS[selected] : undefined;
  return (
    <ChartFrame
      title="Daily goals"
      tag="Today"
      value={<Text style={chartText.value}>{point ? `${share(point)}%` : '84%'}</Text>}
      caption={<Text style={chartText.caption}>{point ? point.label : 'Of every goal'}</Text>}
    >
      <RadialChart.Root
        data={RINGS}
        variant="circle"
        style={styles.chart}
        onRingChange={(_, index) => setSelected(index)}
        onGestureEnd={() => setSelected(-1)}
      >
        <RadialChart.Tracks color={palette.hex1e1e1e} />
        <RadialChart.Bars colors={PALETTE} inactiveOpacity={0.22} />
      </RadialChart.Root>

      <View style={styles.rows}>
        {RINGS.map((ring, index) => {
          const isActive = index === selected;
          return (
            <Pressable
              key={ring.label}
              style={styles.row}
              onPressIn={() => setSelected(index)}
              onPressOut={() => setSelected(-1)}
            >
              <View
                style={[
                  styles.dot,
                  { backgroundColor: PALETTE[index % PALETTE.length] },
                  selected >= 0 && !isActive && styles.dotDim,
                ]}
              />
              <Text numberOfLines={1} style={[styles.rowLabel, isActive && styles.rowLabelActive]}>
                {ring.label}
              </Text>
              <Text style={[styles.rowValue, isActive && styles.rowValueActive]}>
                {formatGoal(ring, index)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ChartFrame>
  );
}
const styles = StyleSheet.create({
  chart: { height: 230, marginTop: 16 },
  rows: {
    marginTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.hex242424,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotDim: { opacity: 0.28 },
  rowLabel: { flex: 1, color: palette.hex8a8a8e, fontSize: 14 },
  rowLabelActive: { color: palette.hexfafafa },
  rowValue: { color: palette.hex8a8a8e, fontSize: 14, fontWeight: '600' },
  rowValueActive: { color: palette.hexfafafa },
});
