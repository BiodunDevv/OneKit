import { StyleSheet, View } from 'react-native';
import AnimatedMaskedText from '../../../../registry/native/components/animated-masked-text/AnimatedMaskedText';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.content}>
          <AnimatedMaskedText
            style={{
              fontSize: 80,
              fontWeight: '200',
            }}
            textWaveLength={1}
            baseTextColor={palette.hex2a2a2a}
          >
            OneKit
          </AnimatedMaskedText>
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
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    gap: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: palette.hexfff,
  },
});
