import { Dimensions, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { VerticalPageCarousel } from '../../../../registry/native/components/vertical-page-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { height } = Dimensions.get('window');
const DATA = [
  {
    id: '1',
    image: {
      uri: '/native/art/6.jpg',
    },
  },
  {
    id: '2',
    image: {
      uri: '/native/art/1.jpg',
    },
  },
  {
    id: '3',
    image: {
      uri: '/native/art/2.jpg',
    },
  },
  {
    id: '4',
    image: {
      uri: '/native/art/3.jpg',
    },
  },
];
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <VerticalPageCarousel
          data={DATA}
          itemHeight={height * 0.65}
          cardMargin={14}
          pagingEnabled
          cardSpacing={6}
          scaleRange={[0.88, 1, 0.88]}
          opacityRange={[0.6, 1, 0.6]}
          renderItem={(...props) => <></>}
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
  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  info: {
    padding: 24,
    backgroundColor: palette.rgba_0_0_0_0d5,
  },
  year: {
    fontSize: 13,
    color: palette.rgba_255_255_255_0d6,
    marginBottom: 6,
  },
  name: {
    fontSize: 20,
    color: palette.hexfff,
    marginBottom: 4,
  },
  artist: {
    fontSize: 15,
    color: palette.rgba_255_255_255_0d7,
  },
});
