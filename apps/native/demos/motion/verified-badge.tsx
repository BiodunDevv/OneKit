import { StyleSheet, View } from 'react-native';
import { INK_PALETTE, VerifiedBadge } from '../../../../registry/native/components/verified-badge';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.large}>
          <VerifiedBadge palette={INK_PALETTE} gap={10} style={styles.badge}>
            <VerifiedBadge.Check size={26} />
            <VerifiedBadge.Name style={styles.name}>OneKit</VerifiedBadge.Name>
            <VerifiedBadge.Handle style={styles.handle}>@onekit</VerifiedBadge.Handle>
          </VerifiedBadge>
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
  large: { transform: [{ scale: 1.7 }] },
  badge: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  name: {
    fontSize: 19,
  },
  handle: {
    fontSize: 15,
  },
});
