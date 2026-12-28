import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import VerticalFlowCarousel from '../../../../registry/native/components/vertical-flow-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width } = Dimensions.get('window');
const DATA = [
  {
    id: '1',
    title: 'Mountain Peak',
    location: 'Switzerland',
    image: '/native/art/4.jpg',
  },
  {
    id: '2',
    title: 'Ocean Waves',
    location: 'Maldives',
    image: '/native/art/5.jpg',
  },
  {
    id: '3',
    title: 'Forest Trail',
    location: 'Canada',
    image: '/native/art/6.jpg',
  },
  {
    id: '4',
    title: 'Desert Dunes',
    location: 'Morocco',
    image: '/native/art/1.jpg',
  },
];
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <VerticalFlowCarousel
          data={DATA}
          itemHeight={210}
          rotationAngle={12}
          opacityInactive={0.5}
          scaleInactive={0.8}
          showBlur
          snapEnabled
          blurIntensity={20}
          contentContainerStyle={styles.carousel}
          renderItem={(item) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={[styles.location, true && {}]}>{item.location}</Text>
            </View>
          )}
        />
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
  },
  carousel: {
    paddingTop: 80,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    width: width - 40,
    height: 280,
    borderRadius: 20,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: palette.rgba_0_0_0_0d4,
  },
  title: {
    fontSize: 22,
    color: palette.hexfff,
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: palette.rgba_255_255_255_0d7,
  },
});
