import { Image, StyleSheet, Text, View } from 'react-native';
import { ExpandableView } from '../../../../registry/native/components/expandable-view';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { art } from '../art';
import { Showcase } from './stage';
export default function ExpandableViewScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <ExpandableView.Root>
          <ExpandableView.Collapsed>
            <SymbolView name="mappin.and.ellipse" tintColor={palette.hex757575} />
            <Text style={styles.label}>View the photo</Text>
          </ExpandableView.Collapsed>
          <ExpandableView.Expanded>
            <Image
              source={{ uri: art('1507525428034') }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
            <ExpandableView.Close />
          </ExpandableView.Expanded>
        </ExpandableView.Root>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.hex000,
  },
});
