import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GooeySearchTabs } from '../../../../registry/native/components/gooey-search-tabs';
import { Feather } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const _TRIGGER_ICON_SIZE: number = 20;
const _ICON_SIZE: number = _TRIGGER_ICON_SIZE * 0.75;
export default function GooeySearchTabsScreen() {
  const insets = useSafeAreaInsets();
  return (
    <Showcase>
      <View
        style={[
          styles.stage,
          {
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          },
        ]}
      >
        <GooeySearchTabs
          intensity={0.2}
          springConfig={{ damping: 12, stiffness: 150, mass: 0.5 }}
          colorScheme={{
            bg: palette.hex1e1e1e,
            fg: palette.hexf5f5f7,
            muted: palette.hex8a8a90,
            indicator: palette.rgba_255_255_255_0d10,
          }}
        >
          <GooeySearchTabs.Trigger>
            <Feather name="search" size={_TRIGGER_ICON_SIZE} color={palette.hexf5f5f7} />
          </GooeySearchTabs.Trigger>

          <GooeySearchTabs.Tabs>
            <GooeySearchTabs.Tab value="docs">
              <GooeySearchTabs.TabIcon>
                <Feather name="file-text" size={_ICON_SIZE} color={palette.hexf5f5f7} />
              </GooeySearchTabs.TabIcon>
              <GooeySearchTabs.TabLabel>Docs</GooeySearchTabs.TabLabel>
            </GooeySearchTabs.Tab>

            <GooeySearchTabs.Tab value="media">
              <GooeySearchTabs.TabIcon>
                <Feather name="image" size={_ICON_SIZE} color={palette.hexf5f5f7} />
              </GooeySearchTabs.TabIcon>
              <GooeySearchTabs.TabLabel>Media</GooeySearchTabs.TabLabel>
            </GooeySearchTabs.Tab>
          </GooeySearchTabs.Tabs>
        </GooeySearchTabs>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
