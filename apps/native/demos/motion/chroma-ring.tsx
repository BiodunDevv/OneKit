import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ChromaRing } from '../../../../registry/native/components/chroma-ring';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.stage}>
          <ChromaRing glow={palette.hexfff} base={palette.hex000000}>
            <View style={styles.contentContainer}>
              <SymbolView name="ring.dashed" tintColor={palette.hexfff} size={20} />

              <Text style={[styles.title, true && {}]}>Chroma Ring</Text>
            </View>
          </ChromaRing>
        </View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    alignItems: 'center',
  },
  stage: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  card: {
    width: 200,
    borderRadius: 18,
    backgroundColor: palette.rgba_255_255_255_0d06,
    overflow: 'hidden',
    bottom: 200,
    right: 100,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 18,
  },
  meta: {
    padding: 12,
  },
  title: {
    color: palette.hexfff,
    fontSize: 15,
  },
  subtitle: {
    color: palette.rgba_255_255_255_0d6,
    fontSize: 12,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
});
