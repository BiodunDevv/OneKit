import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { type OrbitItem, RadialIntro } from '../../../../registry/native/components/radial-intro';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: 1,
    src: '/native/art/2.jpg',
  },
  {
    id: 2,
    src: '/native/art/3.jpg',
  },
  {
    id: 3,
    src: '/native/art/4.jpg',
  },
  {
    id: 4,
    src: '/native/art/5.jpg',
  },
  {
    id: 5,
    src: '/native/art/6.jpg',
  },
];
export default function App() {
  const [expanded, setExpanded] = useState(true);
  const { width } = useWindowDimensions();
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <RadialIntro
          orbitItems={ORBIT_ITEMS}
          expanded={expanded}
          stageSize={Math.min(width - 32, 360)}
          revealOnFanOut={Boolean(false)}
          imageSize={88}
          spinDuration={12}
          onCenterPress={() => setExpanded((v) => !v)}
        />
        <Text style={styles.caption}>
          Tap the top picture to {expanded ? 'gather' : 'spread'} them.
        </Text>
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
  caption: {
    marginTop: 32,
    fontSize: 13,
    color: palette.rgba_255_255_255_0d55,
    letterSpacing: -0.2,
  },
});
