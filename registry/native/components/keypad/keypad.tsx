import { type ReactNode, useMemo } from 'react';
import { View, type ViewProps } from 'react-native';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { KeypadContext, type KeypadSize, type KeypadVariant } from './keypad-context';
import { KeypadDelete } from './keypad-delete';
import { KeypadKey } from './keypad-key';
import { KeypadRow } from './keypad-row';
import { KeypadSpacer } from './keypad-spacer';

export type KeypadLayout = 'decimal' | 'number' | 'pin';

const LETTERS = ['', '', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];
const DIGITS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

export type KeypadProps = Omit<ViewProps, 'children'> & {
  onKeyPress?: (key: string) => void;
  variant?: KeypadVariant;
  size?: KeypadSize;
  layout?: KeypadLayout;
  bottomLeft?: ReactNode;
  showDelete?: boolean;
  onDeleteLongPress?: () => void;
  deleteLabel?: string;
  decimalLabel?: string;
  disabled?: boolean;
  disableAnimation?: boolean;
  children?: ReactNode;
  className?: string;
};

export function Keypad({
  onKeyPress,
  variant = 'plain',
  size = 'md',
  layout = 'decimal',
  bottomLeft,
  showDelete = true,
  onDeleteLongPress,
  deleteLabel,
  decimalLabel = 'Decimal point',
  disabled = false,
  disableAnimation = false,
  children,
  className = '',
  ...props
}: KeypadProps) {
  const reduce = useReducedMotionPreference() || disableAnimation;
  const context = useMemo(
    () => ({ onKeyPress, variant, size, disabled, reduce }),
    [onKeyPress, variant, size, disabled, reduce],
  );
  const pin = layout === 'pin';
  const circle = variant === 'circle';

  const ready = (
    <>
      {DIGITS.map((row) => (
        <KeypadRow key={row[0]}>
          {row.map((d) => (
            <KeypadKey key={d} value={d} sublabel={pin ? LETTERS[Number(d)] : undefined} />
          ))}
        </KeypadRow>
      ))}
      <KeypadRow>
        {bottomLeft ??
          (layout === 'decimal' ? (
            <KeypadKey value="." accessibilityLabel={decimalLabel} />
          ) : (
            <KeypadSpacer />
          ))}
        <KeypadKey value="0" />
        {showDelete ? (
          <KeypadDelete accessibilityLabel={deleteLabel} onLongPress={onDeleteLongPress} />
        ) : (
          <KeypadSpacer />
        )}
      </KeypadRow>
    </>
  );

  return (
    <KeypadContext.Provider value={context}>
      <View
        {...props}
        style={[circle ? { gap: size === 'sm' ? 12 : 16 } : null, props.style]}
        className={className}
      >
        {children ?? ready}
      </View>
    </KeypadContext.Provider>
  );
}
