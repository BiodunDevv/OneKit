import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RadiantButton from '../../../../registry/native/components/radiant-button';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const lights = [
  { label: 'Get started', highlight: palette.hexff9a3c },
  { label: 'Upgrade plan', highlight: palette.hex34d399 },
  { label: 'Join OneKit', highlight: palette.hex60a5fa },
];

export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        {lights.map(({ label, highlight }) => (
          <View key={label}>
            <RadiantButton
              style={styles.button}
              borderRadius={29}
              borderWidth={2.5}
              theme={{
                foreground: palette.hexfff,
                background: palette.hex1c1c1e,
                backgroundSubtle: palette.hex3a3a3c,
                highlight,
                highlightSubtle: highlight,
              }}
              dotOpacity={0.55}
              glowWidth={0.8}
              glowBandWidth={0.24}
              shimmerOpacity={0.55}
            >
              <Text style={styles.text}>{label}</Text>
            </RadiantButton>
          </View>
        ))}
      </GestureHandlerRootView>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 22,
  },
  button: { width: 280, minHeight: 58 },
  text: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.hexfff,
    letterSpacing: 0.3,
  },
});
