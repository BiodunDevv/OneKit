import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StackedChips } from '../../../../registry/native/components/stacked-chips';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        {/* As wide as the open row, so the row opens in the middle of the screen. */}
        <View style={styles.row}>
          <StackedChips>
            <StackedChips.Trigger>
              <View style={[styles.chip, styles.chipPrimary]}>
                <SymbolView name="plus" size={18} tintColor={palette.hex000} />
                <Text style={[styles.chipText, { color: palette.hex000 }]}>New</Text>
              </View>
            </StackedChips.Trigger>

            <StackedChips.Content>
              <StackedChips>
                <StackedChips.Trigger>
                  <View style={[styles.chip, styles.chipSecondary]}>
                    <SymbolView name="doc.fill" size={18} tintColor={palette.hexfff} />
                    <Text style={styles.chipText}>Note</Text>
                  </View>
                </StackedChips.Trigger>
                <StackedChips.Content>
                  <View style={[styles.chip, styles.chipTertiary]}>
                    <SymbolView name="photo.fill" size={18} tintColor={palette.hexfff} />
                    <Text style={styles.chipText}>Photo</Text>
                  </View>
                </StackedChips.Content>
              </StackedChips>
            </StackedChips.Content>
          </StackedChips>
        </View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: { width: 326 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 50,
  },
  chipPrimary: { backgroundColor: palette.hexfff },
  chipSecondary: { backgroundColor: palette.hex333, marginLeft: 20, paddingLeft: 46 },
  chipTertiary: { backgroundColor: palette.hex222, marginLeft: 20, paddingLeft: 46 },
  chipText: { fontSize: 17, fontWeight: '600', color: palette.hexfff },
});
