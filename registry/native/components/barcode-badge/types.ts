import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

type TBarcodePalette = {
  bars: string;
  label: string;
};
type TBarcodeComponents = 'BarcodeBadge.Bars' | 'BarcodeBadge.Label';
interface IBarcodeBadgeContext {
  readonly palette: TBarcodePalette;
  readonly fontFamily: string;
  readonly label: string;
  readonly barCount: number;
}
interface IBarcodeBadgeRoot {
  readonly label: string;
  children?: ReactNode;
  readonly palette?: Partial<TBarcodePalette>;
  readonly barCount?: number;
  readonly hideLabel?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}
interface IBarcodeBadgeBars {
  readonly height?: number;
  readonly gap?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface IBarcodeBadgeLabel {
  children?: ReactNode;
  readonly color?: string;
  readonly style?: StyleProp<TextStyle>;
}

export type {
  IBarcodeBadgeBars,
  IBarcodeBadgeContext,
  IBarcodeBadgeLabel,
  IBarcodeBadgeRoot,
  TBarcodeComponents,
  TBarcodePalette,
};
