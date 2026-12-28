import { useEffect } from 'react';
import { type GestureResponderEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AnimationType,
  EasingType,
  ThemeMode,
  ThemeProvider,
  useTheme,
} from '../../../../registry/native/components/theme-switch';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';

function ThemeSwitchDemo() {
  const { colors, toggleTheme, isDark } = useTheme();
  // Keeps the phone frame's status and home bars the same colour as the screen.
  useEffect(() => {
    const late = setTimeout(
      () =>
        globalThis.parent?.postMessage({ screen: colors.background }, globalThis.location?.origin),
      500,
    );
    return () => clearTimeout(late);
  }, [colors.background]);
  const onPress = (event: GestureResponderEvent) => {
    void toggleTheme({
      // Slate rises from the bottom; dark closes in like shades.
      animationType: isDark ? AnimationType.WipeUp : AnimationType.BlindsHorizontal,
      animationDuration: 900,
      easing: EasingType.EaseInOut,
      touchX: event.nativeEvent.pageX,
      touchY: event.nativeEvent.pageY,
    });
  };
  const soft = palette.rgba_255_255_255_0d10;
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Change theme"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: soft, transform: [{ scale: pressed ? 0.95 : 1 }] },
        ]}
      >
        <SymbolView
          name={isDark ? 'sun.max.fill' : 'moon.fill'}
          tintColor={colors.text}
          size={44}
        />
      </Pressable>
      <Text style={[styles.title, { color: colors.text }]}>{isDark ? 'Dark' : 'Slate'}</Text>
      <Text style={[styles.hint, { color: colors.text }]}>Tap to change the theme</Text>
      <View style={[styles.card, { backgroundColor: soft }]}>
        {[72, 100, 54].map((width) => (
          <View key={width} style={[styles.line, { width: `${width}%`, backgroundColor: soft }]} />
        ))}
      </View>
    </View>
  );
}
export default function HomeScreen() {
  return (
    <ThemeProvider
      defaultTheme={ThemeMode.Dark}
      // The preview phone stays dark, so the other theme is a slate rather than white.
      customLightColors={{ background: palette.hex1f2937, text: palette.hexfff }}
    >
      <ThemeSwitchDemo />
    </ThemeProvider>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    padding: 32,
  },
  button: {
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: '700' },
  hint: { fontSize: 14, opacity: 0.6 },
  card: { alignSelf: 'stretch', borderRadius: 20, padding: 18, gap: 12, marginTop: 18 },
  line: { height: 10, borderRadius: 5 },
});
