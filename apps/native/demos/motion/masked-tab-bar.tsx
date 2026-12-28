import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MaskedTabBar } from '../../../../registry/native/components/masked-tab-bar';
import { Ionicons } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const TABS = [
  { value: 'home', label: 'Home', icon: 'home' },
  { value: 'search', label: 'Search', icon: 'search' },
  { value: 'profile', label: 'Profile', icon: 'person' },
] as const;
export default function MaskedTabBarScreen() {
  const [tab, setTab] = useState<string>('search');
  return (
    <Showcase>
      <View style={styles.center}>
        <MaskedTabBar
          value={tab}
          onValueChange={setTab}
          radius={99}
          style={styles.bar}
          palette={{
            pill: palette.hexf2f2f2,
            active: palette.hex000000,
            inactive: palette.hex7d7d7d,
          }}
        >
          <MaskedTabBar.List>
            {TABS.map(({ value, label, icon }) => (
              <MaskedTabBar.Trigger key={value} value={value}>
                <MaskedTabBar.Icon>
                  {({ color, size, active }) => (
                    <Ionicons name={active ? icon : `${icon}-outline`} size={size} color={color} />
                  )}
                </MaskedTabBar.Icon>
                <MaskedTabBar.Label>{label}</MaskedTabBar.Label>
              </MaskedTabBar.Trigger>
            ))}
          </MaskedTabBar.List>
        </MaskedTabBar>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  bar: {
    backgroundColor: palette.hex171717,
  },
});
