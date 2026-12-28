import { StyleSheet, View } from 'react-native';
import { LiquidChromeText } from '../../../../registry/native/components/liquid-chrome-text';
import type { IChromeColors } from '../../../../registry/native/components/liquid-chrome-text/types';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PATTERN: IChromeColors = {
  sky: palette.hex150a05,
  highlight: palette.hexffe3d1,
  shadow: palette.hex2a0f06,
  ground: palette.hexff6a3d,
  base: palette.hex8a2a12,
  spark: palette.hexffb894,
};
export default function LiquidChromeTextScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <LiquidChromeText
          text="Alex Kim"
          colors={PATTERN}
          fontSizeRatio={0.9}
          fresnel={0.2}
          speed={2.5}
        />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0b0b0b,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
