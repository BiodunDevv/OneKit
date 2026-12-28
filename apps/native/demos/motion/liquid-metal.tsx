import { StyleSheet, View } from 'react-native';
import { LiquidMetal } from '../../../../registry/native/components/liquid-metal';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function LiquidMetalScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <LiquidMetal source={'/native/art/shape.png'} width={560} height={560} rotation={90} />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    color: palette.hexa47148,
    fontSize: 13,
    letterSpacing: 0.4,
  },
});
