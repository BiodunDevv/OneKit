import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

export function ChartFrame({
  title,
  tag,
  value,
  caption,
  children,
}: {
  title: string;
  tag: ReactNode;
  value: ReactNode;
  caption: ReactNode;
  children: ReactNode;
}) {
  return (
    <Showcase>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            {typeof tag === 'string' ? (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ) : (
              tag
            )}
          </View>
          <View style={styles.headline}>
            {value}
            {caption}
          </View>
          {children}
        </View>
      </ScrollView>
    </Showcase>
  );
}

/** Rows of figures under a chart, with a hairline between them. */
export function ChartStats({ items }: { items: { label: string; value: string }[] }) {
  return (
    <View style={styles.stats}>
      {items.map((item) => (
        <View key={item.label} style={styles.stat}>
          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.statLabel}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

export const chartText = StyleSheet.create({
  value: { color: palette.hexfafafa, fontSize: 34, fontWeight: '700', letterSpacing: -0.8 },
  caption: { color: palette.hex8a8a8e, fontSize: 13 },
});

const styles = StyleSheet.create({
  screen: { flex: 1, alignSelf: 'stretch', backgroundColor: palette.hex0a0a0a },
  content: { flexGrow: 1, justifyContent: 'center', padding: 16, paddingVertical: 64 },
  card: { borderRadius: 28, padding: 22, backgroundColor: palette.hex141414 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: palette.hexfafafa, fontSize: 16, fontWeight: '600' },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: palette.hex1e1e1e,
  },
  tagText: { color: palette.hex8a8a8e, fontSize: 12, fontWeight: '600' },
  headline: { alignItems: 'flex-start', marginTop: 14, gap: 2 },
  stats: {
    flexDirection: 'row',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.hex242424,
  },
  stat: { flex: 1, gap: 2 },
  statValue: { color: palette.hexfafafa, fontSize: 18, fontWeight: '600' },
  statLabel: { color: palette.hex8a8a8e, fontSize: 12 },
});
