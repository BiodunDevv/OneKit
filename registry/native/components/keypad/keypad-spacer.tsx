import { View } from 'react-native';
import { KEY_SIZES, useKeypad } from './keypad-context';

export function KeypadSpacer() {
  const { variant, size } = useKeypad();
  const { height } = KEY_SIZES[variant][size];
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      style={variant === 'circle' ? { width: height, height } : { flex: 1, height }}
    />
  );
}
