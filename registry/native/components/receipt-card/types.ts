import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

type TReceiptPalette = {
  paper: string;
  ink: string;
  muted: string;
  rule: string;
  leader: string;
  accent: string;
};
type TReceiptEdgeSide = 'top' | 'bottom';
type TReceiptComponents =
  | 'ReceiptCard.Header'
  | 'ReceiptCard.Store'
  | 'ReceiptCard.Meta'
  | 'ReceiptCard.Separator'
  | 'ReceiptCard.Items'
  | 'ReceiptCard.Item'
  | 'ReceiptCard.Total'
  | 'ReceiptCard.Note'
  | 'ReceiptCard.Barcode'
  | 'ReceiptCard.TornEdge';
interface IReceiptCardContext {
  readonly palette: TReceiptPalette;
  readonly fontFamily: string;
  readonly width: number;
}
interface IReceiptCardRoot {
  children: ReactNode;
  readonly palette?: Partial<TReceiptPalette>;
  readonly width?: number;
  readonly tilted?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly paperStyle?: StyleProp<ViewStyle>;
}
interface IReceiptCardSlot {
  children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IReceiptCardText {
  children: ReactNode;
  readonly style?: StyleProp<TextStyle>;
}
interface IReceiptCardSeparator {
  readonly variant?: 'dashed' | 'solid';
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface IReceiptCardItem {
  readonly label: string;
  readonly value: string;
  readonly leader?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly labelStyle?: StyleProp<TextStyle>;
  readonly valueStyle?: StyleProp<TextStyle>;
}
interface IReceiptCardTotal {
  readonly label?: string;
  readonly value: string;
  readonly style?: StyleProp<ViewStyle>;
  readonly labelStyle?: StyleProp<TextStyle>;
  readonly valueStyle?: StyleProp<TextStyle>;
}
interface IReceiptCardBarcode {
  readonly code: string;
  readonly showCode?: boolean;
  readonly height?: number;
  readonly width?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
  readonly codeStyle?: StyleProp<TextStyle>;
}
interface IReceiptCardTornEdge {
  readonly side?: TReceiptEdgeSide;
  readonly toothWidth?: number;
  readonly toothHeight?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}

export type {
  IReceiptCardBarcode,
  IReceiptCardContext,
  IReceiptCardItem,
  IReceiptCardRoot,
  IReceiptCardSeparator,
  IReceiptCardSlot,
  IReceiptCardText,
  IReceiptCardTornEdge,
  IReceiptCardTotal,
  TReceiptComponents,
  TReceiptEdgeSide,
  TReceiptPalette,
};
