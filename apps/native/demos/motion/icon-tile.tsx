import { AiBrowserIcon, LayersIcon, Notification03Icon, Sparkle } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { StyleSheet, Text, View } from 'react-native';
import { IconTile } from '../../../../registry/native/components/icon-tile';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const TILES = [
  { label: 'Alerts', tone: undefined, icon: Notification03Icon },
  { label: 'Layers', tone: 'gray', icon: LayersIcon },
  { label: 'Browser', tone: 'red', icon: AiBrowserIcon },
  { label: 'Magic', tone: 'orange', icon: Sparkle },
] as const;

export default function IconTileScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.grid}>
          {TILES.map(({ label, tone, icon }) => (
            <View key={label} style={styles.cell}>
              <IconTile.Root size={96} tone={tone} cornerRadius={30}>
                <IconTile.Icon>
                  <HugeiconsIcon icon={icon} size={46} color={palette.hexfff} />
                </IconTile.Icon>
              </IconTile.Root>
              <Text style={styles.label}>{label}</Text>
            </View>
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
    alignItems: 'center',
  },
  grid: { width: 280, flexDirection: 'row', flexWrap: 'wrap', rowGap: 32 },
  cell: { width: 140, alignItems: 'center', gap: 10 },
  label: { color: palette.hex8a8a8a, fontSize: 14 },
});
