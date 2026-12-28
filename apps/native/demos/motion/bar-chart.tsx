import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import type { IBarChartPoint } from '../../../../registry/native/components/bar-chart';
import BarChart from '../../../../registry/native/components/bar-chart';
import { palette } from '../../../../registry/native/styles/colors';
import { ChartFrame, ChartStats, chartText } from './chart-frame';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = [3.2, 4.6, 2.8, 5.1, 6.4, 7.9, 5.5];
const data: IBarChartPoint[] = DAYS.map((label, i) => ({ label, value: HOURS[i] as number }));
const total = HOURS.reduce((sum, value) => sum + value, 0);

function duration(value: number) {
  const hours = Math.floor(value);
  return `${hours}h ${Math.round((value - hours) * 60)}m`;
}

export default function BarChartScreen() {
  const [selected, setSelected] = useState<IBarChartPoint | null>(null);
  return (
    <ChartFrame
      title="Screen time"
      tag="This week"
      value={<Text style={chartText.value}>{duration(selected ? selected.value : total / 7)}</Text>}
      caption={<Text style={chartText.caption}>{selected ? selected.label : 'Daily average'}</Text>}
    >
      <BarChart.Root
        data={data}
        leftInset={0}
        barRatio={0.56}
        style={styles.chart}
        onBarChange={setSelected}
        onGestureEnd={() => setSelected(null)}
      >
        <BarChart.Grid color={palette.rgba_255_255_255_0d10} />
        <BarChart.Bars color={palette.hex0a84ff} activeColor={palette.hex5ac8fa} radius={8} />
        <BarChart.XAxis style={styles.axis} activeStyle={styles.axisActive} />
      </BarChart.Root>
      <ChartStats
        items={[
          { label: 'Total', value: duration(total) },
          { label: 'Longest', value: duration(Math.max(...HOURS)) },
          { label: 'Shortest', value: duration(Math.min(...HOURS)) },
        ]}
      />
    </ChartFrame>
  );
}

const styles = StyleSheet.create({
  chart: { height: 210, marginTop: 18 },
  axis: { color: palette.hex6e6e73, fontSize: 11 },
  axisActive: { color: palette.hexfafafa },
});
