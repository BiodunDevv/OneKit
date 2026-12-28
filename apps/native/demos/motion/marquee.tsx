import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Marquee from '../../../../registry/native/components/marquee';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const WIDTH = Dimensions.get('window').width;
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.marqueeContainer}>
          <Marquee>
            <Text style={[styles.text, {}]}>⋆ ✦ ⋆</Text>

            <View style={styles.divider} />

            <Text style={[styles.text, {}]}>OneKit</Text>
          </Marquee>

          <LinearGradient
            pointerEvents="none"
            colors={[palette.hex0a0a0a, 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.leftGradient}
          />

          <LinearGradient
            pointerEvents="none"
            colors={['transparent', palette.hex0a0a0a]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.rightGradient}
          />
        </View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
  },
  marqueeContainer: {
    width: WIDTH,
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  leftGradient: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 100,
    zIndex: 2,
  },
  rightGradient: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 100,
    zIndex: 2,
  },
  divider: {
    width: 20,
  },
  text: {
    fontSize: 35,
    color: palette.hexfff,
  },
});
