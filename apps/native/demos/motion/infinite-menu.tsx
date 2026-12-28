import { Dimensions, StyleSheet, View } from 'react-native';
import InfiniteMenu, { type IMenuItem } from '../../../../registry/native/components/infinite-menu';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MENU_HEIGHT = SCREEN_WIDTH * 0.9;
const MENU_ITEMS: IMenuItem[] = [
  {
    title: 'Bloom',
    image: '/native/art/5.jpg',
  },
  {
    title: 'Drift',
    image: '/native/art/6.jpg',
  },
  {
    title: 'Wings',
    image: '/native/art/1.jpg',
  },
  {
    title: 'Ember',
    image: '/native/art/2.jpg',
  },
];
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.menuContainer}>
          <InfiniteMenu items={MENU_ITEMS} scale={0.7} style={styles.menu} />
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
  header: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  title: {
    color: palette.hexfff,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: palette.hex8a8a8a,
    fontSize: 14,
    marginTop: 4,
  },
  menuContainer: {
    height: MENU_HEIGHT,
    marginHorizontal: 16,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: palette.hex0a0a0a,
  },
  menu: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    bottom: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: palette.rgba_255_255_255_0d1,
  },
  badgeText: {
    color: palette.hexfff,
    fontSize: 13,
    fontWeight: '600',
  },
});
