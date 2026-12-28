import { Dimensions, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MorphicTabBar } from '../../../../registry/native/components/morphing-tabbar';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export default function App() {
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.header}>
          <MorphicTabBar
            light={{
              tabBackground: palette.hexffffff,
              inactiveText: palette.hex000000,
              activeText: palette.hex000000,
              shadowColor: palette.rgba_255_255_255_0d2,
              glassBackground: palette.rgba_255_255_255_0d1,
            }}
          >
            <MorphicTabBar.List>
              <MorphicTabBar.Trigger value="/home">
                <MorphicTabBar.Label>Home</MorphicTabBar.Label>
              </MorphicTabBar.Trigger>
              <MorphicTabBar.Trigger value="/search">
                <MorphicTabBar.Label>Search</MorphicTabBar.Label>
              </MorphicTabBar.Trigger>
              <MorphicTabBar.Trigger value="/profile">
                <MorphicTabBar.Label>Profile</MorphicTabBar.Label>
              </MorphicTabBar.Trigger>
              <MorphicTabBar.Trigger value="/settings">
                <MorphicTabBar.Label>Settings</MorphicTabBar.Label>
              </MorphicTabBar.Trigger>
            </MorphicTabBar.List>
          </MorphicTabBar>
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 70,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    color: palette.hexfff,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 12,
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
    height: '100%',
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
