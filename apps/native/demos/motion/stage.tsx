import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '../../../../registry/native/styles/colors';

/** A dark full screen for examples that lay themselves out. */
export function Showcase({ children }: { children?: ReactNode; disableBackButton?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: palette.hex0a0a0a }}>
      {children}
    </View>
  );
}
