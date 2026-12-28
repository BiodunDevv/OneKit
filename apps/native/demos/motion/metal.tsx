import { StyleSheet, View } from 'react-native';
import Metal from '../../../../registry/native/components/metal';
import { FontAwesome } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const _size: number = 28;
const _colors: string[] = [
  palette.hex120703,
  palette.hex321006,
  palette.hex67210c,
  palette.hexb74616,
  palette.hexffd0a8,
  palette.hexf47732,
  palette.hex8e3011,
  palette.hex210a04,
];
export default function MetalScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <Metal borderWidth={8} bevel={3.5} noiseScale={0.88} sharpness={2} colors={_colors}>
          <View style={styles.box}>
            <FontAwesome name="heart" size={_size} color={palette.hexfff} />
          </View>
        </Metal>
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
  box: {
    width: 100,
    height: 100,
    borderRadius: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
