import { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import ElasticSlider from '../../../../registry/native/components/elastic-slider';
import { Ionicons } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function ElasticSliderScreen() {
  const [val, setVal] = useState<number>(34);
  return (
    <Showcase>
      <View style={styles.container}>
        <ElasticSlider.Root
          defaultValue={val}
          style={{
            width: Dimensions.get('window').width - 220,
          }}
          onValueChange={setVal}
        >
          <ElasticSlider.Leading>
            <Ionicons name="volume-low" size={24} color={palette.hexfff} />
          </ElasticSlider.Leading>
          <ElasticSlider.Track>
            <ElasticSlider.Fill color={palette.hexfff} />
          </ElasticSlider.Track>
          <ElasticSlider.Trailing>
            <Ionicons name="volume-high" size={24} color={palette.hexfff} />
          </ElasticSlider.Trailing>
        </ElasticSlider.Root>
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
});
