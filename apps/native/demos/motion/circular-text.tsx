import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { CircularText } from '../../../../registry/native/components/circular-text';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View>
          <CircularText text=" ✦ ⋆ ONEKIT IS ✦ ⋆ AWESOME" pressEffect="accelerate" />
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
