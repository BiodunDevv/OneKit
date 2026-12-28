import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AnimatedChip } from '../../../../registry/native/components/animated-chip';
import {
  SymbolView,
  type SymbolViewProps,
} from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const FILTERS: {
  value: string;
  label: string;
  icon: SymbolViewProps['name'];
  color: string;
  tint: string;
}[] = [
  {
    value: 'all',
    label: 'All',
    icon: 'square.grid.2x2.fill',
    color: palette.hexffffff,
    tint: palette.hex000000,
  },
  {
    value: 'music',
    label: 'Music',
    icon: 'music.note',
    color: palette.hexff375f,
    tint: palette.hexffffff,
  },
  {
    value: 'videos',
    label: 'Videos',
    icon: 'play.fill',
    color: palette.hex5e5ce6,
    tint: palette.hexffffff,
  },
];
export default function App() {
  const [filter, setFilter] = useState<string | number>('all');
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.large}>
          <AnimatedChip.Group value={filter} onValueChange={setFilter}>
            {FILTERS.map(({ value, label, icon, color, tint }) => (
              <AnimatedChip.Item key={value} value={value} activeColor={color}>
                <AnimatedChip.Icon>
                  {({ selected }) => (
                    <SymbolView
                      name={icon}
                      size={18}
                      tintColor={selected ? tint : palette.hex5c5c60}
                      resizeMode="scaleAspectFit"
                    />
                  )}
                </AnimatedChip.Icon>
                <AnimatedChip.Label color={tint}>{label}</AnimatedChip.Label>
              </AnimatedChip.Item>
            ))}
          </AnimatedChip.Group>
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  large: { transform: [{ scale: 1.6 }] },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.hex0a0a0a,
  },
});
