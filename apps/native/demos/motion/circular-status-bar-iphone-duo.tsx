import { StyleSheet, View } from 'react-native';
import { CircularStatusBarIphoneDuo } from '../../../../registry/native/components/circular-status-bar-iphone-duo';
import { Showcase } from './stage';
export default function CircularStatusBarIphoneDuoScreen() {
  return (
    <Showcase disableBackButton>
      <View style={styles.container}>
        <CircularStatusBarIphoneDuo size={220} reverse />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
