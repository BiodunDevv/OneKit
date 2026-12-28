import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import WaveScrawler from '../../../../registry/native/components/wave-scrawler';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const IMAGES = [
  {
    uri: '/native/art/5.jpg',
  },
  {
    uri: '/native/art/6.jpg',
  },
  {
    uri: '/native/art/1.jpg',
  },
];
export default function WaveScrawlerExample() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % IMAGES.length);
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.card}>
          <WaveScrawler
            source={IMAGES}
            index={index}
            amplitude={2}
            colorSeparation={15}
            style={styles.scrawler}
          />
          <Pressable onPress={next} style={StyleSheet.absoluteFill} />
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex111,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 320,
    height: 420,
    overflow: 'hidden',
    backgroundColor: palette.hex1a1a1a,
  },
  scrawler: {
    flex: 1,
  },
  dots: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: palette.rgba_255_255_255_0d4,
  },
  dotActive: {
    backgroundColor: palette.hexfff,
  },
});
