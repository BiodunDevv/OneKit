import { StyleSheet, View } from 'react-native';
import { CurvedMarquee } from '../../../../registry/native/components/curved-marquee';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function CurvedMarqueeScreen() {
  return (
    <Showcase>
      <View style={{ flex: 1, alignSelf: 'stretch' }}>
        <CurvedMarquee
          direction="left"
          text="⋆ ✦ ⋆ ONEKIT"
          style={StyleSheet.absoluteFill as never}
        />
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
});
