import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { WithSpringConfig } from 'react-native-reanimated';

type TSocialProvider = 'google' | 'x' | 'github' | 'apple' | 'pinterest' | 'tiktok' | 'meta';
type TSocialVariant = 'outline' | 'filled' | 'ghost';
type TSocialPalette = {
  surface: string;
  border: string;
  label: string;
  icon?: string;
};
type TSocialAlign = 'center' | 'start';
type TSocialComponents = 'SocialButton.Icon' | 'SocialButton.Label';
interface ISocialIconProps {
  readonly size: number;
  readonly color?: string;
}
interface ISocialButtonContext {
  readonly palette: TSocialPalette;
  readonly provider: TSocialProvider;
  readonly iconSize: number;
  readonly fullWidth: boolean;
  readonly gap: number;
  readonly labelWidth?: number;
  readonly align: TSocialAlign;
}
interface ISocialButtonRoot {
  readonly provider: TSocialProvider;
  children: ReactNode;
  readonly variant?: TSocialVariant;
  readonly palette?: Partial<TSocialPalette>;
  readonly onPress?: () => void;
  readonly disabled?: boolean;
  readonly fullWidth?: boolean;
  readonly radius?: number;
  readonly borderWidth?: number;
  readonly gap?: number;
  readonly labelWidth?: number;
  readonly iconSize?: number;
  readonly align?: TSocialAlign;
  readonly springConfig?: WithSpringConfig;
  readonly accessibilityLabel?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface ISocialButtonIcon {
  children?: ReactNode;
  readonly size?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface ISocialButtonLabel {
  children?: ReactNode;
  readonly numberOfLines?: number;
  readonly style?: StyleProp<TextStyle>;
}

export type {
  ISocialButtonContext,
  ISocialButtonIcon,
  ISocialButtonLabel,
  ISocialButtonRoot,
  ISocialIconProps,
  TSocialAlign,
  TSocialComponents,
  TSocialPalette,
  TSocialProvider,
  TSocialVariant,
};
