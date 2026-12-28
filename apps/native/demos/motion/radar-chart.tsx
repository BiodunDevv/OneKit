import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { IRadarChartSeries } from '../../../../registry/native/components/radar-chart';
import RadarChart from '../../../../registry/native/components/radar-chart';
import { Tabs } from '../../../../registry/native/components/tab-parts';
import { palette } from '../../../../registry/native/styles/colors';
import { ChartFrame, chartText } from './chart-frame';

const AXES = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'CSS', 'Python'];
const DESKTOP = palette.hex3b82f6;
const MOBILE = palette.hex22c55e;
const PERIODS = ['2023', '2024', '2025'] as const;
type TPeriod = (typeof PERIODS)[number];
const DATA: Record<TPeriod, IRadarChartSeries[]> = {
  '2023': [
    { name: 'Desktop', color: DESKTOP, values: [190, 90, 150, 0, 160, 40] },
    { name: 'Mobile', color: MOBILE, values: [60, 70, 80, 140, 90, 10] },
  ],
  '2024': [
    { name: 'Desktop', color: DESKTOP, values: [186, 205, 237, 173, 209, 214] },
    { name: 'Mobile', color: MOBILE, values: [80, 200, 120, 190, 130, 140] },
  ],
  '2025': [
    { name: 'Desktop', color: DESKTOP, values: [240, 290, 200, 150, 180, 260] },
    { name: 'Mobile', color: MOBILE, values: [190, 250, 210, 230, 150, 220] },
  ],
};
export default function RadarChartScreen() {
  const [period, setPeriod] = useState<TPeriod>('2024');
  const [axis, setAxis] = useState<string | null>(null);
  const handlePeriodChange = useCallback((value: string) => {
    if (PERIODS.includes(value as TPeriod)) setPeriod(value as TPeriod);
  }, []);
  const series = DATA[period];
  const index = axis === null ? -1 : AXES.indexOf(axis);
  const score = (values: readonly number[]) =>
    index >= 0
      ? (values[index] ?? 0)
      : Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  return (
    <ChartFrame
      title="Skill coverage"
      tag={
        <Tabs.Root value={period} onValueChange={handlePeriodChange}>
          <Tabs.List size="default" style={styles.segmented}>
            {PERIODS.map((option) => (
              <Tabs.Trigger
                key={option}
                value={option}
                style={styles.segment}
                labelStyle={styles.segmentLabel}
              >
                {option}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>
      }
      value={
        <View style={styles.key}>
          {series.map((item) => (
            <View key={item.name} style={styles.keyItem}>
              <View style={styles.keyName}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <Text style={chartText.caption}>{item.name}</Text>
              </View>
              <Text style={chartText.value}>{score(item.values)}</Text>
            </View>
          ))}
        </View>
      }
      caption={<Text style={chartText.caption}>{axis ?? 'Average score'}</Text>}
    >
      <RadarChart.Root
        data={DATA[period]}
        axes={AXES}
        style={styles.chart}
        labelInset={30}
        onAxisChange={setAxis}
        onGestureEnd={() => setAxis(null)}
      >
        <RadarChart.Grid color={palette.rgba_255_255_255_0d10} />
        <RadarChart.Axes color={palette.rgba_255_255_255_0d10} />
        <RadarChart.Shapes
          fillOpacity={0.16}
          dotFillColor={palette.hex141414}
          activeDotRadius={0}
        />
        <RadarChart.Labels style={styles.axisLabel} activeStyle={styles.axisLabelActive} />
      </RadarChart.Root>
    </ChartFrame>
  );
}
const styles = StyleSheet.create({
  key: { flexDirection: 'row', gap: 32 },
  keyItem: { gap: 2 },
  keyName: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  segmented: { borderRadius: 999 },
  segment: { paddingHorizontal: 10, height: 28 },
  segmentLabel: { fontSize: 12 },
  chart: { height: 300, marginTop: 12 },
  axisLabel: { color: palette.hex8a8a8e, fontSize: 12 },
  axisLabelActive: { color: palette.hexfafafa },
});
