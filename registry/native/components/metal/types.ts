import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type MetalStop =
  | string
  | {
      color: string;
      alpha: number;
    };
interface IMetal {
  children?: ReactNode;
  colors?: readonly MetalStop[];
  borderWidth?: number;
  borderRadius?: number;
  softness?: number;
  opacity?: number;
  glow?: number;
  sheen?: number;
  speed?: number;
  bands?: number;
  sharpness?: number;
  distortion?: number;
  noiseScale?: number;
  bevel?: number;
  contrast?: number;
  direction?: number;
  paused?: boolean;
  style?: StyleProp<ViewStyle>;
}

export type { IMetal, MetalStop };
