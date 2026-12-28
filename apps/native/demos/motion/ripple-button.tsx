import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { RippleButton } from '../../../../registry/native/components/ripple-button';
import { Feather } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function RippleButtonScreen() {
  const [loading, setLoading] = useState<boolean>(false);
  const onPress = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }, []);
  return (
    <Showcase>
      <View style={styles.container}>
        <RippleButton.Root theme="dark" size="lg" onPress={onPress}>
          <RippleButton.Content>
            <RippleButton.Label>Continue</RippleButton.Label>
          </RippleButton.Content>
        </RippleButton.Root>

        <RippleButton.Root
          theme="dark"
          variant="secondary"
          size="lg"
          icon={<Feather name="download" size={16} color={palette.hexf6f3ec} />}
          loading={loading}
          onPress={onPress}
        >
          <RippleButton.Content>
            <RippleButton.Label>Download</RippleButton.Label>
          </RippleButton.Content>
        </RippleButton.Root>

        <RippleButton.Root theme="dark" variant="outline" size="lg">
          <RippleButton.Content>
            <RippleButton.Label>Learn more</RippleButton.Label>
          </RippleButton.Content>
        </RippleButton.Root>

        <RippleButton.Root theme="dark" variant="destructive" size="lg">
          <RippleButton.Content>
            <RippleButton.Label>Delete</RippleButton.Label>
          </RippleButton.Content>
        </RippleButton.Root>

        <RippleButton.Root theme="dark" variant="ghost" size="icon-lg">
          <RippleButton.Icon>
            <Feather name="more-horizontal" size={18} color={palette.hexf6f3ec} />
          </RippleButton.Icon>
        </RippleButton.Root>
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
    gap: 14,
  },
});
