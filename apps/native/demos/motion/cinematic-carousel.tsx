import type React from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { CinematicCarousel } from '../../../../registry/native/components/cinematic-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const SCREEN_WIDTH: number = Dimensions.get('window').width;
interface Item {
  id: string;
  title: string;
  color: string;
  image?: string;
}
const DATA: Item[] = [
  {
    id: '1',
    title: 'First Item',
    color: palette.hexff5733,
    image: '/native/art/6.jpg',
  },
  {
    id: '2',
    title: 'Second Item',
    color: palette.hex33ff57,
    image: '/native/art/1.jpg',
  },
  {
    id: '3',
    title: 'Third Item',
    color: palette.hex3357ff,
    image: '/native/art/2.jpg',
  },
  {
    id: '4',
    title: 'Fourth Item',
    color: palette.hexf333ff,
    image: '/native/art/3.jpg',
  },
];
const WIDTH = 300;
const HEIGHT = 200;
const App = () => {
  const renderItem: React.FC<any> = ({
    item,
    index,
  }: {
    item: Item;
    index: number;
  }): React.JSX.Element => {
    return (
      <View
        style={{
          width: WIDTH,
          height: HEIGHT,
          overflow: 'hidden',
        }}
      >
        <Image
          style={{
            width: '100%',
            height: '100%',
          }}
          source={{
            uri: item.image,
          }}
        />
      </View>
    );
  };
  return (
    <Showcase>
      <View style={styles.container}>
        <CinematicCarousel data={[...DATA]} renderItem={renderItem as any} spacing={10} />
      </View>
    </Showcase>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: palette.hex000,
  },
});
export default App;
