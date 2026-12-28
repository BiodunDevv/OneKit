import { StyleSheet, Text, View } from 'react-native';
import { Coupon, EMERALD_PALETTE } from '../../../../registry/native/components/coupon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.brand}>OneKit</Text>
            <Text style={styles.eyebrow}>Checkout</Text>
          </View>

          <View style={styles.rule} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Subtotal</Text>
            <Text style={styles.rowValue}>$148.00</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Shipping</Text>
            <Text style={styles.rowValue}>Free</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Discount</Text>
            <Text style={styles.rowValue}>−$29.60</Text>
          </View>

          <Coupon border="dashed" palette={EMERALD_PALETTE} style={styles.coupon}>
            <Coupon.Code style={styles.couponCode}>ONEKIT20</Coupon.Code>
            <Coupon.Discount>20% off</Coupon.Discount>
          </Coupon>

          <View style={styles.rule} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>$118.40</Text>
          </View>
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
  card: {
    width: 320,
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
  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: palette.hexa1a1aa,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 20,
    backgroundColor: palette.hexd4d4d8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
  },
  rowLabel: {
    fontSize: 14,
    color: palette.hex71717a,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '500',
    color: palette.hex27272a,
  },
  coupon: {
    alignSelf: 'stretch',
    marginTop: 20,
  },
  couponCode: {
    flex: 1,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: palette.hexa1a1aa,
  },
  totalValue: {
    fontSize: 26,
    fontWeight: '600',
    letterSpacing: -0.6,
    color: palette.hex18181b,
  },
});
