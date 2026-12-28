import { Dimensions, StyleSheet, View } from 'react-native';
import CircularList from '../../../../registry/native/components/circular-list';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export default function App() {
  const CONTACTS = [
    '/native/art/5.jpg',
    '/native/art/6.jpg',
    '/native/art/1.jpg',
    '/native/art/2.jpg',
    '/native/art/3.jpg',
    '/native/art/4.jpg',
    '/native/art/5.jpg',
  ];
  return (
    <Showcase>
      <View style={styles.listContainer}>
        <CircularList data={CONTACTS} scaleEnabled={Boolean(false)} reverse={false} />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 70,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.hex1a1a1a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.hexfff,
  },
  placeholder: {
    width: 40,
  },
  listContainer: {
    height: SCREEN_WIDTH * 0.6,
    marginTop: SCREEN_HEIGHT * 0.35,
  },
  actions: {
    alignItems: 'center',
    gap: 24,
    paddingHorizontal: 24,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: palette.hex1a1a1a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  callButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: palette.hex30d158,
  },
  hint: {
    fontSize: 13,
    color: palette.hex444,
  },
});
