import type { ReactNode } from 'react';
import type { LayoutChangeEvent, StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { Gesture } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';

type Region = 'left' | 'middle' | 'right';
interface IElasticSliderContext {
  readonly value: SharedValue<number>;
  readonly overflow: SharedValue<number>;
  readonly region: SharedValue<Region>;
  readonly scale: SharedValue<number>;
  readonly sliderWidth: SharedValue<number>;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly isStepped: boolean;
  readonly gesture: ReturnType<typeof Gesture.Pan>;
  readonly onTrackLayout: (event: LayoutChangeEvent) => void;
}
interface IElasticSliderRoot {
  children?: ReactNode;
  readonly value?: number;
  readonly defaultValue?: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly isStepped?: boolean;
  readonly onValueChange?: (value: number) => void;
  readonly onDragStart?: () => void;
  readonly onDragEnd?: (finalValue: number) => void;
  readonly style?: StyleProp<ViewStyle>;
}
interface IElasticSliderTrack {
  children?: ReactNode;
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface IElasticSliderFill {
  readonly color?: string;
  readonly style?: StyleProp<ViewStyle>;
}
interface IElasticSliderAccessory {
  children?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
interface IElasticSliderValue {
  readonly format?: (value: number) => string;
  readonly style?: StyleProp<TextStyle>;
}

export type {
  IElasticSliderAccessory,
  IElasticSliderContext,
  IElasticSliderFill,
  IElasticSliderRoot,
  IElasticSliderTrack,
  IElasticSliderValue,
  Region,
};
