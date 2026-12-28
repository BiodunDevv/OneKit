import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Carousel3D } from '../../../../registry/native/components/3d-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PLACES = [
  'Mountain lake',
  'Canyon road',
  'Glass tower',
  'Sunlit room',
  'Forest path',
  'Evening shore',
];
const PHOTOS = [...PLACES, ...PLACES].map((_, i) => `/native/art/${(i % 6) + 1}.jpg`);

export default function Carousel3DScreen() {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.root}>
        <View style={styles.heading}>
          <Text style={styles.title}>{PLACES[index % PLACES.length]}</Text>
          <Text style={styles.subtitle}>Drag to turn</Text>
        </View>
        <Carousel3D
          data={PHOTOS}
          onIndexChange={setIndex}
          itemWidth={width * 0.42}
          itemHeight={width * 0.56}
          gap={14}
          perspectiveFactor={3}
          backOpacity={0.25}
          borderRadius={22}
        />
      </GestureHandlerRootView>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', gap: 16, backgroundColor: palette.hex000 },
  heading: { alignItems: 'center', gap: 4 },
  title: { color: palette.hexfff, fontSize: 24, fontWeight: '700' },
  subtitle: { color: palette.hex8a8a8a, fontSize: 14 },
});
