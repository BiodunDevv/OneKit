import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import GooeyText from '../../../../registry/native/components/gooey-text';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const GOOEY_TEXTS: string[] = ['ONEKIT', 'IS', 'AWESOME!'];
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.content}>
          <GooeyText texts={GOOEY_TEXTS} color={palette.paper} fontSize={50} />
        </View>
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
  content: {},
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: palette.hexfff,
  },
  subtitle: {
    fontSize: 15,
    color: palette.hex555,
  },
  card: {
    backgroundColor: palette.hex141414,
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 20,
  },
  triggerContent: {
    padding: 16,
  },
  triggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  triggerText: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.hexfff,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: palette.hex1a1a1a,
    borderRadius: 12,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 15,
    color: palette.hexfff,
  },
  destructiveText: {
    color: palette.hexff453a,
  },
});
