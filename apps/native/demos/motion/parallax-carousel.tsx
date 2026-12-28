import { Dimensions, StyleSheet, View } from 'react-native';
import { ParallaxCarousel } from '../../../../registry/native/components/parallax-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const _width = SCREEN_WIDTH - 50;
const _height = SCREEN_HEIGHT * 0.4;
export default function App() {
  const ITEMS: string[] = [
    '/native/art/1.jpg',
    '/native/art/2.jpg',
    '/native/art/3.jpg',
    '/native/art/4.jpg',
  ];
  return (
    <Showcase>
      <View style={styles.container}>
        <ParallaxCarousel
          data={ITEMS.map((v) => ({ image: { uri: v } }))}
          renderItem={() => <></>}
          itemHeight={_height}
          itemWidth={_width}
          parallaxIntensity={1}
        />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
    backgroundColor: palette.hex0a0a0a,
  },
});
