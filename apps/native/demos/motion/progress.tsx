import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AnimatedProgressBar } from '../../../../registry/native/components/progress';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const bars: { label: string; share: number; colors: [string, string] }[] = [
  { label: 'Upload', share: 1, colors: [palette.hexfff3bf, palette.hexffd43b] },
  { label: 'Storage', share: 0.72, colors: [palette.hex60efff, palette.hex0072ff] },
  { label: 'Goal', share: 0.5, colors: [palette.hex86efac, palette.hex22c55e] },
];

export default function ProgressScreen() {
  const [progress, setProgress] = useState(0.6);
  const step = (by: number) =>
    setProgress((value) => Math.min(1, Math.max(0, Math.round((value + by) * 10) / 10)));

  return (
    <Showcase>
      <View style={styles.container}>
        <Text style={styles.total}>{Math.round(progress * 100)}%</Text>
        {bars.map((bar) => (
          <View key={bar.label} style={styles.group}>
            <View style={styles.line}>
              <Text style={styles.label}>{bar.label}</Text>
              <Text style={styles.value}>{Math.round(progress * bar.share * 100)}%</Text>
            </View>
            <AnimatedProgressBar
              progress={progress * bar.share}
              height={18}
              useGradient
              gradientColors={bar.colors}
              borderRadius={99}
            />
          </View>
        ))}
        <View style={styles.row}>
          {[
            ['−10%', -0.1],
            ['+10%', 0.1],
          ].map(([label, by]) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              style={styles.button}
              onPress={() => step(by as number)}
            >
              <Text style={styles.buttonText}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    justifyContent: 'center',
    alignSelf: 'stretch',
    paddingHorizontal: 28,
    gap: 28,
  },
  total: { color: palette.hexfff, fontSize: 64, fontWeight: '700', textAlign: 'center' },
  group: { gap: 10 },
  line: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: palette.hexfff, fontSize: 16, fontWeight: '600' },
  value: { color: palette.hex8a8a90, fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 8 },
  button: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 99,
    backgroundColor: palette.hex1c1c1e,
  },
  buttonText: { color: palette.hexfff, fontSize: 16, fontWeight: '600' },
});
