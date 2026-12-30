import type { ReactNode, Ref } from 'react';
import type { PressableProps, StyleProp, ViewInstance, ViewStyle } from 'react-native';
import type { IconProps, IconSource } from '../../primitives/render-icon';

export type ButtonVariant =
  'primary' | 'secondary' | 'ghost' | 'outline' | 'accent' | 'success' | 'destructive' | 'tonal';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
export type ButtonIconProps = IconProps;
export type ButtonIcon = IconSource;

export type ButtonBaseProps = Omit<PressableProps, 'children' | 'style'> & {
  variant?: ButtonVariant;
  pressScale?: number;
  ripple?: boolean;
  disableAnimation?: boolean;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ViewInstance>;
};

export type ButtonRootProps = ButtonBaseProps & {
  size?: ButtonSize;
  children?: ReactNode;
};

export type ButtonText = string | number | readonly (string | number)[];

export type ButtonProps = ButtonBaseProps &
  (
    | {
        size?: Exclude<ButtonSize, 'icon'>;
        children: ButtonText;
        startIcon?: ButtonIcon;
        endIcon?: ButtonIcon;
        icon?: never;
      }
    | {
        size: 'icon';
        icon: ButtonIcon;
        accessibilityLabel: string;
        children?: never;
        startIcon?: never;
        endIcon?: never;
      }
  );

export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

export type StatefulButtonProps = ButtonBaseProps & {
  size?: Exclude<ButtonSize, 'icon'>;
  state?: ButtonState;
  children: string;
  loadingText?: string;
  successText?: string;
  errorText?: string;
  icon?: ButtonIcon;
  loadingIcon?: ButtonIcon;
  successIcon?: ButtonIcon;
  errorIcon?: ButtonIcon;
};
