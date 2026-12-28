import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SeekBar } from '../../../../registry/native/components/seek-bar/SeekBar';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const [value, setValue] = useState<number>(0);
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <SeekBar
          value={value}
          onValueChange={setValue}
          showThumb={false}
          trackScale={3.5}
          activeHeight={40}
        />
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  title: {
    fontSize: 35,
    color: palette.hexfff,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 15,
    color: palette.hexaaa,
  },
  headerRight: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.hex1a1a1a,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    height: 340,
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardImage: {
    width: 300,
    height: 400,
    resizeMode: 'cover',
  },
  cardGradient: {
    ...StyleSheet.absoluteFill,
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    gap: 8,
  },
  albumName: {
    fontSize: 16,
    color: palette.hexfff,
    letterSpacing: 1,
  },
  artistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  artistText: {
    fontSize: 13,
    color: palette.rgba_255_255_255_0d7,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: palette.rgba_255_255_255_0d4,
  },
  yearText: {
    fontSize: 13,
    color: palette.rgba_255_255_255_0d5,
  },
  footer: {
    paddingHorizontal: 24,
    marginTop: 32,
    gap: 20,
  },
  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: palette.hex141414,
    padding: 12,
    borderRadius: 16,
  },
  nowPlayingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  nowPlayingImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  nowPlayingInfo: {
    flex: 1,
    gap: 2,
  },
  nowPlayingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.hexfff,
  },
  nowPlayingArtist: {
    fontSize: 12,
    color: palette.hex666,
  },
  nowPlayingControls: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.hexfff,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dotIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: palette.hex333,
  },
  dotIndicatorActive: {
    width: 20,
    backgroundColor: palette.hexfff,
  },
});
