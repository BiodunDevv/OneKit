import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '../../../../registry/native/styles/colors';

/** A background shown the way an app would use it: behind a welcome screen. */
export function BackdropScreen({
  title,
  about,
  children,
}: {
  title: string;
  about: string;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <View style={[StyleSheet.absoluteFill, styles.back]}>{children}</View>
      <LinearGradient
        pointerEvents="none"
        colors={['transparent', palette.rgba_0_0_0_0d7, palette.hex000]}
        style={styles.shade}
      />
      <View
        pointerEvents="box-none"
        style={[
          styles.front,
          {
            paddingTop: Math.max(insets.top, 54) + 4,
            paddingBottom: Math.max(insets.bottom, 32) + 4,
          },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <Image source={{ uri: '/onekit-mark-ember.png' }} style={styles.mark} />
            <Text style={styles.name}>OneKit</Text>
          </View>
          <Pressable accessibilityRole="button" style={styles.pill}>
            <Text style={styles.pillText}>Get started</Text>
          </Pressable>
        </View>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.about}>{about} Add it with one command and make it yours.</Text>
          <Pressable accessibilityRole="button" style={styles.primary}>
            <Text style={styles.primaryText}>Start building</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.secondary}>
            <Text style={styles.secondaryText}>Browse components</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.hex000 },
  back: { overflow: 'hidden', alignItems: 'center' },
  shade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%' },
  front: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mark: { width: 24, height: 24 },
  name: { color: palette.hexfff, fontSize: 16, fontWeight: '700' },
  pill: {
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    backgroundColor: palette.hexfff,
  },
  pillText: { color: palette.hex000, fontSize: 13, fontWeight: '600' },
  title: { color: palette.hexfff, fontSize: 32, fontWeight: '700', letterSpacing: -0.8 },
  about: {
    color: palette.rgba_255_255_255_0d6,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 22,
  },
  primary: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.hexfff,
  },
  primaryText: { color: palette.hex000, fontSize: 15, fontWeight: '600' },
  secondary: {
    height: 48,
    borderRadius: 24,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: palette.rgba_255_255_255_0d18,
    backgroundColor: palette.rgba_255_255_255_0d06,
  },
  secondaryText: { color: palette.hexfff, fontSize: 15, fontWeight: '600' },
});
