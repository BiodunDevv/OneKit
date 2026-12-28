import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AnimatedThemeToggle } from '../../../../registry/native/components/animated-theme-toggle';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const [isDark, setIsDark] = useState(false);
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.row}>
          <AnimatedThemeToggle
            isDark={isDark}
            onToggle={() => setIsDark(!isDark)}
            size={98}
            color={palette.hexfff}
            strokeWidth={1.3}
          />
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {},
  label: {
    fontSize: 16,
    color: palette.hexfff,
    width: 40,
  },
});
