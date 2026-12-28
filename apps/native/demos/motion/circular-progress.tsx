import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { CircularProgress } from '../../../../registry/native/components/circular-progress';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withTiming(72, {
      easing: Easing.bezier(0.95, 0.1, 0.95, 1),
      duration: 2000,
    });
  }, []);
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View>
          <CircularProgress
            progress={progress}
            size={120}
            strokeWidth={12}
            outerCircleColor={palette.rgba_255_255_255_0d15}
            backgroundColor={palette.hex0000000f}
            renderIcon={() => <></>}
          />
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
    justifyContent: 'center',
  },
});
