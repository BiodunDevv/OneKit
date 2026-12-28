import { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { SiriIOS27 } from '../../../../registry/native/components/siri-ios-27';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width, height } = Dimensions.get('window');
const longestSide = Math.max(width, height);
const SIZE = longestSide * 0.5;
const PALETTES: {
  key: string;
  swatch: string;
  colors?: string[];
}[] = [
  { key: 'rainbow', swatch: palette.hexffffff, colors: undefined },
  {
    key: 'ocean',
    swatch: palette.hex00c6ff,
    colors: [palette.hex00c6ff, palette.hex0072ff, palette.hex00ffa3],
  },
  {
    key: 'sunset',
    swatch: palette.hexff6a00,
    colors: [palette.hexff6a00, palette.hexee0979, palette.hexffd200],
  },
  { key: 'mint', swatch: palette.hex2af598, colors: [palette.hex2af598, palette.hex08aeea] },
  {
    key: 'violet',
    swatch: palette.hexc471f5,
    colors: [palette.hexfa71cd, palette.hexc471f5, palette.hex7873f5],
  },
];
export default function SiriIos27Screen() {
  const [active, setActive] = useState(0);
  return (
    <Showcase>
      <View style={styles.stage}>
        <SiriIOS27 width={SIZE} height={SIZE} colors={PALETTES[active].colors} />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatches: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 24,
  },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  swatchActive: {
    borderColor: palette.hexffffff,
  },
});
