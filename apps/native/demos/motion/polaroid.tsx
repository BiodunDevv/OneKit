import { StyleSheet, View } from 'react-native';
import { Polaroid } from '../../../../registry/native/components/polaroid';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PHOTO = {
  uri: '/native/art/3.jpg',
};
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <Polaroid width={272} tilt={-3} onPress={() => {}}>
          <Polaroid.Tape width={104} height={26} tilt={-4} />
          <Polaroid.Photo source={PHOTO} alt="An empty shoreline at golden hour" aspectRatio={1} />
          <Polaroid.Footer>
            <Polaroid.Caption>Low tide, no one around</Polaroid.Caption>
            <Polaroid.Meta>Aug 2026</Polaroid.Meta>
          </Polaroid.Footer>
        </Polaroid>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
