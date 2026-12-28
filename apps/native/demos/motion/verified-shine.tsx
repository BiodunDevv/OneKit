import { StyleSheet, View } from 'react-native';
import { VerifiedShine } from '../../../../registry/native/components/verified-shine';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function VerifiedShineScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <VerifiedShine size={140} shineWidth={1} />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 36,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    color: palette.hexfafafa,
    fontSize: 17,
    fontWeight: '700',
  },
});
