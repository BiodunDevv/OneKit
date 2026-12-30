import type { ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
export interface AnimationConfig {
  scale?: boolean;
  rotate?: boolean;
  translateY?: boolean;
}
export interface MediaListProps<T> {
  data: T[];
  chunkSize: number;
  renderItem?: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string;
  screenWidth?: number;
  blurIntensity?: number;
  animationConfig?: AnimationConfig;
  contentContainerStyle?: StyleProp<ViewStyle>;
}
export interface MediaListWrapperProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
export interface MediaListTitleProps {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}
