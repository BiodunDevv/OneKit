import type { ReactNode } from 'react';
import type { ImageSourcePropType, StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { WithSpringConfig } from 'react-native-reanimated';

type TProfilePalette = {
  surface: string;
  cover: string;
  name: string;
  handle: string;
  bio: string;
  location: string;
  action: string;
  actionLabel: string;
  avatarRing: string;
  outline: string;
};
type TProfileComponents =
  | 'ProfileCard.Cover'
  | 'ProfileCard.Avatar'
  | 'ProfileCard.Body'
  | 'ProfileCard.Header'
  | 'ProfileCard.Name'
  | 'ProfileCard.Handle'
  | 'ProfileCard.Bio'
  | 'ProfileCard.Location'
  | 'ProfileCard.Action';
interface IProfileCardContext {
  readonly palette: TProfilePalette;
  readonly coverHeight: number;
  readonly width: number;
  readonly springConfig: WithSpringConfig;
}
interface IProfileCardRoot {
  children: ReactNode;
  readonly palette?: Partial<TProfilePalette>;
  readonly width?: number;
  readonly radius?: number;
  readonly outlineWidth?: number;
  readonly outlineColor?: string;
  readonly innerRadius?: number;
  readonly coverHeight?: number;
  readonly springConfig?: WithSpringConfig;
  readonly style?: StyleProp<ViewStyle>;
}
interface IProfileCardCover {
  readonly source?: ImageSourcePropType;
  readonly alt?: string;
  children?: ReactNode;
  readonly height?: number;
  readonly bottomRadius?: number;
  readonly style?: StyleProp<ViewStyle>;
}
interface IProfileCardAvatar {
  readonly source: ImageSourcePropType;
  readonly alt?: string;
  readonly size?: number;
  readonly radius?: number;
  readonly ring?: number;
  readonly inset?: number;
  readonly overlap?: number;
  readonly style?: StyleProp<ViewStyle>;
}
interface IProfileCardSlot {
  children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IProfileCardText {
  children: ReactNode;
  readonly numberOfLines?: number;
  readonly style?: StyleProp<TextStyle>;
}
interface IProfileCardLocation {
  children: ReactNode;
  readonly icon?: ReactNode;
  readonly numberOfLines?: number;
  readonly style?: StyleProp<ViewStyle>;
  readonly textStyle?: StyleProp<TextStyle>;
}
interface IProfileCardAction {
  children: ReactNode;
  readonly onPress?: () => void;
  readonly disabled?: boolean;
  readonly radius?: number;
  readonly style?: StyleProp<ViewStyle>;
  readonly textStyle?: StyleProp<TextStyle>;
}

export type {
  IProfileCardAction,
  IProfileCardAvatar,
  IProfileCardContext,
  IProfileCardCover,
  IProfileCardLocation,
  IProfileCardRoot,
  IProfileCardSlot,
  IProfileCardText,
  TProfileComponents,
  TProfilePalette,
};
