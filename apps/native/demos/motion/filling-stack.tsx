import { Dimensions, Image, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { FlingStack } from '../../../../registry/native/components/filling-stack';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
interface Card {
  id: string;
  uri: string;
}
export default function App() {
  const cards: Card[] = [
    {
      id: '1',
      uri: '/native/art/3.jpg',
    },
    {
      id: '2',
      uri: '/native/art/4.jpg',
    },
    {
      id: '3',
      uri: '/native/art/5.jpg',
    },
    {
      id: '4',
      uri: '/native/art/6.jpg',
    },
  ];
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <FlingStack
          data={cards}
          visibleCount={4}
          cardWidth={SCREEN_WIDTH - 48}
          cardHeight={480}
          useBlur={true}
          blurIntensity={25}
          tint="dark"
          renderItem={({ item }) => <Image source={{ uri: item.uri }} style={styles.card} />}
        />
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 1,
    width: '100%',
    borderRadius: 24,
  },
});
