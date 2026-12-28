import { StyleSheet, View } from 'react-native';
import { SquircleView } from '../../../../registry/native/components/squircle-view';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function SquircleViewScreen() {
  return (
    <Showcase>
      <View style={styles.stage}>
        <SquircleView style={styles.view} backgroundColor={palette.hexfe3737} cornerRadius={84}>
          <View style={styles.container}>
            <SymbolView
              name="square.stack.3d.down.right.fill"
              tintColor={palette.hexddebe0}
              size={120}
            />
          </View>
        </SquircleView>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  stage: {
    flex: 1,
    backgroundColor: palette.hex000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  view: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});
