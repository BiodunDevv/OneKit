import { Image, StyleSheet, View } from 'react-native';
import { BlurCarousel } from '../../../../registry/native/components/blur-carousel';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const DATA = [
    {
      id: '1',
      image: '/native/art/4.jpg',
    },
    {
      id: '2',
      image: '/native/art/5.jpg',
    },
    {
      id: '3',
      image: '/native/art/6.jpg',
    },
  ];
  return (
    <Showcase>
      <View style={styles.container}>
        <BlurCarousel
          data={DATA}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{
                  uri: item.image,
                }}
                style={StyleSheet.absoluteFill}
              />
            </View>
          )}
        />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    justifyContent: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: palette.hexfff,
  },
  card: {
    width: '100%',
    height: 390,
    borderRadius: 8,
    overflow: 'hidden',
    padding: 24,
    justifyContent: 'space-between',
  },
  cardGradient: {
    ...StyleSheet.absoluteFill,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: palette.rgba_255_255_255_0d2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: palette.rgba_0_0_0_0d2,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: palette.hexfff,
  },
  cardMiddle: {
    gap: 8,
  },
  cardTitle: {
    fontSize: 44,
    fontWeight: '600',
    color: palette.hexfff,
  },
  cardSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.rgba_255_255_255_0d9,
  },
  cardDescription: {
    fontSize: 14,
    color: palette.rgba_255_255_255_0d6,
    lineHeight: 20,
    marginTop: 4,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  statBox: {
    gap: 2,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    color: palette.hexfff,
  },
  statLabel: {
    fontSize: 13,
    color: palette.rgba_255_255_255_0d6,
  },
  arrowButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: palette.rgba_0_0_0_0d2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
