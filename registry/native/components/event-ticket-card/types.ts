import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

type TTicketPalette = {
  surface: string;
  ink: string;
  muted: string;
  perforation: string;
  bars: string;
};
type TTicketPerforation = 'dashed' | 'solid' | 'none';
type TTicketStubSide = 'left' | 'right';
type TTicketComponents =
  | 'EventTicketCard.Main'
  | 'EventTicketCard.Eyebrow'
  | 'EventTicketCard.Title'
  | 'EventTicketCard.Holder'
  | 'EventTicketCard.Details'
  | 'EventTicketCard.Detail'
  | 'EventTicketCard.Stub'
  | 'EventTicketCard.Barcode'
  | 'EventTicketCard.Code';
interface IEventTicketCardContext {
  readonly palette: TTicketPalette;
  readonly fontFamily: string;
  readonly stubWidth: number;
  readonly perforation: TTicketPerforation;
  readonly stubSide: TTicketStubSide;
}
interface IEventTicketCardRoot {
  children: ReactNode;
  readonly palette?: Partial<TTicketPalette>;
  readonly width?: number;
  readonly radius?: number;
  readonly stubWidth?: number;
  readonly notchRadius?: number;
  readonly perforation?: TTicketPerforation;
  readonly stubSide?: TTicketStubSide;
  readonly style?: StyleProp<ViewStyle>;
}
interface IEventTicketCardSlot {
  children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IEventTicketCardText {
  children: ReactNode;
  readonly numberOfLines?: number;
  readonly style?: StyleProp<TextStyle>;
}
interface IEventTicketCardDetail {
  readonly label: string;
  readonly value: string;
  readonly style?: StyleProp<ViewStyle>;
  readonly labelStyle?: StyleProp<TextStyle>;
  readonly valueStyle?: StyleProp<TextStyle>;
}
interface IEventTicketCardBarcode {
  readonly code: string;
  readonly height?: number;
  readonly width?: number;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface IEventTicketCardCode {
  children: ReactNode;
  readonly vertical?: boolean;
  readonly style?: StyleProp<TextStyle>;
}

export type {
  IEventTicketCardBarcode,
  IEventTicketCardCode,
  IEventTicketCardContext,
  IEventTicketCardDetail,
  IEventTicketCardRoot,
  IEventTicketCardSlot,
  IEventTicketCardText,
  TTicketComponents,
  TTicketPalette,
  TTicketPerforation,
  TTicketStubSide,
};
