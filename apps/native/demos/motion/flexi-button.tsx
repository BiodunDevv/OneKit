import { StyleSheet, View } from 'react-native';
import { FlexiButton } from '../../../../registry/native/components/flexi-button';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const launchDate = new Date('2026-07-20T14:30:00');
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.content}>
          <FlexiButton />
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: palette.hex1a1a1a,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: palette.hex555,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  date: {
    fontSize: 15,
    color: palette.hex333,
    marginTop: 8,
  },
});
