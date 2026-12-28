import { Dimensions, StyleSheet, View } from 'react-native';
import { ScaleCarousel } from '../../../../registry/native/components/scale-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export default function App() {
  const ASSETS = [
    {
      image: {
        uri: '/native/art/1.jpg',
      },
    },
    {
      image: {
        uri: '/native/art/2.jpg',
      },
    },
    {
      image: {
        uri: '/native/art/3.jpg',
      },
    },
    {
      image: {
        uri: '/native/art/4.jpg',
      },
    },
  ];
  return (
    <Showcase>
      <View style={styles.container}>
        <ScaleCarousel
          data={ASSETS}
          itemWidth={SCREEN_WIDTH}
          itemHeight={SCREEN_HEIGHT * 0.6}
          scaleRange={[1.8, 1, 1.8]}
          rotationRange={[20, 0, -20]}
          pagingEnabled
          renderItem={() => <></>}
        />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0d0d0d,
  },
});
