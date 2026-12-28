import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Pressable } from '../../../../registry/native/components/pressable';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <Pressable
          pressAnimation={{
            scale: 0.97,
            useSpring: true,
            stiffness: 550,
            mass: 0.5,
            damping: 50,
            rotate: -5,
          }}
          feedback={{ haptic: true, hapticType: 'medium' }}
        >
          <View style={styles.btn}>
            <Text style={[styles.btnText, true && {}]}>Get Started</Text>
          </View>
        </Pressable>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: palette.hexfff,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 99,
  },
  btnText: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.hex000,
  },
});
