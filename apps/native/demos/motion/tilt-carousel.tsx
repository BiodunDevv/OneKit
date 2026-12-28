import { Image, StyleSheet, View } from 'react-native';
import { TiltCarousel } from '../../../../registry/native/components/tilt-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

interface Assets {
  id: string;
  image: string;
}
export default function App() {
  const assets: Assets[] = [
    {
      id: '1',
      image: '/native/art/4.jpg',
    },
    {
      id: '2',
      image: '/native/art/5.jpg',
    },
    {
      id: '3',
      image: '/native/art/6.jpg',
    },
    {
      id: '4',
      image: '/native/art/1.jpg',
    },
  ];
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.carouselContainer}>
          <TiltCarousel
            data={assets}
            itemWidth={350}
            itemHeight={500}
            marginHorizontal={20}
            rotationAngle={30}
            translateYValue={55}
            useBlur={true}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
              </View>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    justifyContent: 'center',
  },
  carouselContainer: {
    marginTop: 0,
  },
  card: {
    flex: 1,
    backgroundColor: palette.hex000,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.hex1a1a1a,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
