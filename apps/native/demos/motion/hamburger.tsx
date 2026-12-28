import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import { HamburgerIcon } from '../../../../registry/native/components/hamburger';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const _size: number = 150;
export default function HamburgerScreen() {
  const progress = useSharedValue<number>(0);
  const onPress = useCallback(() => {
    progress.value = withTiming(progress.value === 1 ? 0 : 1);
  }, []);
  return (
    <Showcase>
      <View style={styles.container}>
        <HamburgerIcon progress={progress} color={palette.hexfff} onPress={onPress} size={_size} />
      </View>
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
});
