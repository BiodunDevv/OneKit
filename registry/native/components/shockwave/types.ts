import type { ComponentRef, ReactNode, RefObject } from 'react';
import type { StyleProp, View, ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

type ShockwaveValue = 'from' | 'to';
interface IShockwaveOrigin {
  x: number;
  y: number;
}
interface IShockwaveProps {
  value: ShockwaveValue;
  width: number;
  height: number;
  duration?: number;
  origin?: IShockwaveOrigin;
  shockStrength?: number;
  lensingSpread?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
  onTransitionEnd?: (value: ShockwaveValue) => void;
}
interface IShockwaveSlotProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}
interface IShockwaveContext {
  fromRef: RefObject<ComponentRef<typeof View> | null>;
  toRef: RefObject<ComponentRef<typeof View> | null>;
  activeValue: ShockwaveValue;
  isTransitioning: boolean;
  incoming: ShockwaveValue | null;
  progress: SharedValue<number>;
  origin: IShockwaveOrigin;
  reach: number;
}

export type {
  IShockwaveContext,
  IShockwaveOrigin,
  IShockwaveProps,
  IShockwaveSlotProps,
  ShockwaveValue,
};
