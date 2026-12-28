import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { BorderBeam } from '../../../../registry/native/components/border-beam';
import { Feather, SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const RADIUS = 23;
const WIDTH = Dimensions.get('window').width;
const RAF_SIZE = 19;
const _ICON_SIZE = RAF_SIZE * 0.89;
export default function BorderBeamScreen() {
  return (
    <Showcase>
      <View
        style={[
          styles.stage,
          {
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          },
        ]}
      >
        <BorderBeam
          style={styles.beam}
          borderRadius={RADIUS}
          borderWidth={1.5}
          colors={[palette.hexc15f3c, palette.hexc15f3c, palette.hexc15f3c]}
          ambient={0}
          duration={3}
          intensity={0.9}
          glow={14}
        >
          <View style={styles.card}>
            <Text style={[styles.placeholder, {}]}>Ask anything</Text>

            <View style={styles.row}>
              <Feather name="plus" size={_ICON_SIZE} color={palette.hexe9e9ee} />
              <View style={styles.model}>
                <Text style={[styles.modelText, {}]}>Balanced</Text>
              </View>
              <View style={{ flex: 1 }} />
              <View style={styles.actions}>
                <Feather name="mic" size={_ICON_SIZE} color={palette.hexe9e9ee} />
                <View style={styles.send}>
                  <SymbolView name="waveform" size={_ICON_SIZE} tintColor={palette.hex000} />
                </View>
              </View>
            </View>
          </View>
        </BorderBeam>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  beam: {
    width: WIDTH * 0.9,
  },
  card: {
    width: '100%',
    borderRadius: RADIUS,
    gap: 28,
    backgroundColor: palette.hex121212,
    padding: 20,
  },
  placeholder: {
    color: palette.hex6b6b73,
    fontSize: _ICON_SIZE * 0.87,
    fontWeight: '400',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  model: {
    backgroundColor: palette.hex1f1f1f,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 22,
  },
  modelText: {
    color: palette.hexc9c9d1,
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  send: {
    width: 28,
    height: 28,
    borderRadius: 19,
    backgroundColor: palette.hexfff,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: {
    padding: 12,
  },
});
