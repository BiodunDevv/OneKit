import { StyleSheet, Text, View } from 'react-native';
import { BarcodeBadge } from '../../../../registry/native/components/barcode-badge';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.tag}>
          <View style={styles.header}>
            <Text style={styles.brand}>OneKit</Text>
            <Text style={styles.edition}>01 / 50</Text>
          </View>

          <View style={styles.rule} />

          <Text style={styles.product}>Cotton Overshirt</Text>
          <Text style={styles.subtitle}>Garment dyed, boxy fit</Text>

          <View style={styles.meta}>
            <View>
              <Text style={styles.metaLabel}>Size</Text>
              <Text style={styles.metaValue}>M</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Color</Text>
              <Text style={styles.metaValue}>Ecru</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Price</Text>
              <Text style={styles.metaValue}>$148</Text>
            </View>
          </View>

          <BarcodeBadge
            label="RCTX 0421 M"
            barCount={44}
            palette={{ bars: palette.hex18181b, label: palette.hex71717a }}
            style={styles.badge}
          >
            <BarcodeBadge.Bars height={52} gap={2} />
            <BarcodeBadge.Label style={styles.badgeLabel} />
          </BarcodeBadge>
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
    gap: 56,
  },
  tag: {
    width: 300,
    padding: 26,
    borderRadius: 22,
    backgroundColor: palette.hexfafaf9,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 4,
    textTransform: 'uppercase',
    color: palette.hex18181b,
  },
  edition: {
    fontSize: 11,
    letterSpacing: 2,
    color: palette.hexa1a1aa,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 20,
    backgroundColor: palette.hexd4d4d8,
  },
  product: {
    fontSize: 26,
    fontWeight: '600',
    letterSpacing: -0.6,
    color: palette.hex18181b,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: palette.hexa1a1aa,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 30,
  },
  metaLabel: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: palette.hexa1a1aa,
  },
  metaValue: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: '500',
    color: palette.hex27272a,
  },
  badge: {
    alignItems: 'center',
    gap: 10,
  },
  badgeLabel: {
    fontSize: 11,
    letterSpacing: 4,
  },
  footerBadge: {
    alignItems: 'center',
  },
});
