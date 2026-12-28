import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { SkiaRippleEffect } from '../../../../registry/native/components/skia-ripple';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width } = Dimensions.get('window');
const CARD_WIDTH: number = 350;
const CARD_HEIGHT: number = 350;
const IMAGE_URI: string = '/native/art/5.jpg';
export default function SkiaRippleScreen() {
  const [, setLoaded] = useState<boolean>(false);
  const bold = true ? 'SfProRoundedBold' : undefined;
  const medium = true ? 'SfProRoundedMedium' : undefined;
  return (
    <Showcase>
      <View style={styles.stage}>
        <SkiaRippleEffect width={CARD_WIDTH} height={CARD_HEIGHT} borderRadius={20}>
          <View style={styles.card}>
            <Image
              source={{ uri: IMAGE_URI }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
              onLoad={() => setLoaded(true)}
            />

            <LinearGradient
              colors={['transparent', palette.rgba_0_0_0_0d35, palette.rgba_0_0_0_0d98]}
              locations={[0, 0.55, 1]}
              style={styles.fade}
            />
            <View style={styles.content}>
              <Text style={[styles.title, {}]}>Be Free</Text>
              <Text style={[styles.subtitle, {}]}>Make every moment truly yours.</Text>
            </View>
          </View>
        </SkiaRippleEffect>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    flex: 1,
    backgroundColor: palette.hex0d0d0d,
    justifyContent: 'flex-end',
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '50%',
  },
  content: {
    padding: 22,
    gap: 5,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.rgba_255_255_255_0d16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  badgeText: {
    color: palette.hexffffff,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  title: {
    color: palette.hexffffff,
    fontSize: 34,
  },
  subtitle: {
    color: palette.rgba_255_255_255_0d75,
    fontSize: 15,
    lineHeight: 21,
  },
  hint: {
    color: palette.hex666,
    fontSize: 13,
  },
});
