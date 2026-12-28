import { StyleSheet, View } from 'react-native';
import { PhotoStack } from '../../../../registry/native/components/photo-stack';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PHOTOS = [
  {
    uri: '/native/art/2.jpg',
    caption: 'Shoreline',
  },
  {
    uri: '/native/art/3.jpg',
    caption: 'Pine trail',
  },
  {
    uri: '/native/art/4.jpg',
    caption: 'Low fog',
  },
];
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <PhotoStack size={196} lift={14} offsets={[-56, 0, 56]}>
          {PHOTOS.map(({ uri, caption }) => (
            <PhotoStack.Item key={caption} onPress={() => {}}>
              <PhotoStack.Photo source={{ uri }} alt={caption} />
              <PhotoStack.Caption>{caption}</PhotoStack.Caption>
            </PhotoStack.Item>
          ))}
        </PhotoStack>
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
