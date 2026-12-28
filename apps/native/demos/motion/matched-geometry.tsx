import { Image, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MatchedGeometry } from '../../../../registry/native/components/matched-geometry';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.stage}>
          <View style={styles.card}>
            <MatchedGeometry id="swan">
              <Image
                source={{
                  uri: '/native/art/4.jpg',
                }}
                style={styles.image}
              />
            </MatchedGeometry>

            <View style={styles.meta}>
              <Text style={[styles.title, {}]}>Mute Swan</Text>
              <Text style={[styles.subtitle, {}]}>Tap to expand</Text>
            </View>
          </View>
        </View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
  },
  stage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 200,
    borderRadius: 18,
    backgroundColor: palette.rgba_255_255_255_0d06,
    overflow: 'hidden',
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
});
