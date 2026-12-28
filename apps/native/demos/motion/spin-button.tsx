import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { LinearTransition } from 'react-native-reanimated';
import SpinButton from '../../../../registry/native/components/spin-button';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <Animated.View style={styles.content} layout={LinearTransition}>
          <SpinButton
            colors={{
              active: {
                background: palette.hex121212,
                text: palette.hexfff,
              },
            }}
            spinnerConfig={{
              containerBackground: palette.hex121212,
            }}
            animationConfig={{
              spring: {
                damping: 50,
                stiffness: 250,
                mass: 1,
              },
            }}
          />
        </Animated.View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: 140,
  },
});
