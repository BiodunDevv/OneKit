import { StyleSheet, Text, View } from 'react-native';
import {
  SplitViewBottom,
  SplitViewHandle,
  SplitViewRoot,
  SplitViewTop,
} from '../../../../registry/native/components/split-view';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const TINT = palette.hexf2f2f5;
const MUTED = palette.rgba_242_242_245_0d4;
const WEEK = [
  { day: 'Mon', value: 0.42 },
  { day: 'Tue', value: 0.68 },
  { day: 'Wed', value: 0.35 },
  { day: 'Thu', value: 0.86 },
  { day: 'Fri', value: 0.54 },
  { day: 'Sat', value: 1 },
  { day: 'Sun', value: 0.24 },
];
const FIGURES = [
  { value: '6.1', unit: 'km' },
  { value: '412', unit: 'kcal' },
  { value: '54', unit: 'min' },
];

export default function SplitViewScreen() {
  return (
    <Showcase>
      <View style={styles.stage}>
        <SplitViewRoot
          style={styles.root}
          gap={28}
          initialTopHeight={340}
          minTopHeight={150}
          minBottomHeight={180}
        >
          <SplitViewTop style={styles.pane}>
            <Text style={styles.title}>Today</Text>
            <View style={styles.middle}>
              <Text style={styles.value}>8,412</Text>
              <Text style={styles.caption}>of 10,000 steps</Text>
            </View>
            <View style={styles.goal}>
              <View style={styles.filled} />
            </View>
            <View style={styles.figures}>
              {FIGURES.map((figure) => (
                <View key={figure.unit} style={styles.figure}>
                  <Text style={styles.number}>{figure.value}</Text>
                  <Text style={styles.day}>{figure.unit}</Text>
                </View>
              ))}
            </View>
          </SplitViewTop>

          <SplitViewHandle />

          <SplitViewBottom style={styles.pane}>
            <Text style={styles.title}>This week</Text>
            <View style={styles.chart}>
              {WEEK.map((item) => (
                <View key={item.day} style={styles.column}>
                  <View style={styles.track}>
                    <View
                      style={[
                        styles.bar,
                        { height: `${item.value * 100}%` },
                        item.value === 1 && styles.barPeak,
                      ]}
                    />
                  </View>
                  <Text style={styles.day}>{item.day}</Text>
                </View>
              ))}
            </View>
          </SplitViewBottom>
        </SplitViewRoot>
      </View>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, alignSelf: 'stretch' },
  root: { flex: 1, backgroundColor: palette.hex000 },
  pane: {
    borderRadius: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: palette.hex1a1a1a,
    padding: 22,
    gap: 14,
  },
  title: { color: TINT, fontSize: 20, fontWeight: '700' },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  value: { color: TINT, fontSize: 64, fontWeight: '700', letterSpacing: -2 },
  caption: { color: MUTED, fontSize: 15 },
  goal: { height: 10, borderRadius: 5, backgroundColor: palette.rgba_242_242_245_0d14 },
  filled: { width: '84%', height: 10, borderRadius: 5, backgroundColor: TINT },
  figures: { flexDirection: 'row', justifyContent: 'space-between' },
  figure: { alignItems: 'center', flex: 1 },
  number: { color: TINT, fontSize: 22, fontWeight: '600' },
  chart: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  column: { flex: 1, alignItems: 'center', gap: 10, height: '100%' },
  track: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderRadius: 8, backgroundColor: palette.rgba_242_242_245_0d14 },
  barPeak: { backgroundColor: TINT },
  day: { color: MUTED, fontSize: 12 },
});
