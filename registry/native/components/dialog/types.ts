import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

type TDialogTheme = 'light' | 'dark';
type TDialogDirection = 'top' | 'bottom' | 'left' | 'right';
type TDialogContext =
  | 'Dialog.Trigger'
  | 'Dialog.Portal'
  | 'Dialog.Overlay'
  | 'Dialog.Content'
  | 'Dialog.Close'
  | 'Dialog.Header'
  | 'Dialog.Footer'
  | 'Dialog.Title'
  | 'Dialog.Description';
interface IDialogPalette {
  scrim: string;
  surface: string;
  border: string;
  title: string;
  description: string;
  close: string;
  closeBg: string;
}
interface IDialogRoot {
  children: ReactNode;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
  readonly theme?: TDialogTheme;
}
interface IDialogTrigger {
  children: ReactNode;
  readonly asChild?: boolean;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
}
interface IDialogPortal {
  children: ReactNode;
  readonly statusBarTranslucent?: boolean;
  readonly dismissOnBackPress?: boolean;
}
interface IDialogOverlay {
  children?: ReactNode;
  readonly intensity?: number;
  readonly tint?: string;
  readonly dismissOnPress?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
}
interface IDialogContent {
  children: ReactNode;
  readonly from?: TDialogDirection;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
}
interface IDialogClose {
  children?: ReactNode;
  readonly asChild?: boolean;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
}
interface IDialogHeader {
  children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IDialogFooter {
  children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IDialogTitle {
  children: ReactNode;
  readonly style?: StyleProp<TextStyle>;
}
interface IDialogDescription {
  children: ReactNode;
  readonly style?: StyleProp<TextStyle>;
}
interface IDialogContextValue {
  isOpen: boolean;
  isMounted: boolean;
  theme: TDialogTheme;
  palette: IDialogPalette;
  progress: SharedValue<number>;
  open: () => void;
  close: () => void;
  setOpen: (open: boolean) => void;
}

export type {
  IDialogClose,
  IDialogContent,
  IDialogContextValue,
  IDialogDescription,
  IDialogFooter,
  IDialogHeader,
  IDialogOverlay,
  IDialogPalette,
  IDialogPortal,
  IDialogRoot,
  IDialogTitle,
  IDialogTrigger,
  TDialogContext,
  TDialogDirection,
  TDialogTheme,
};
