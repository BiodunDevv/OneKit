import type { StyleProp, TextStyle } from 'react-native';

interface IAnimatedMaskedText {
  children: string;
  readonly speed?: number;
  readonly textWaveLength?: number;
  readonly colors?: string[];
  readonly baseTextColor?: string;
  readonly style?: StyleProp<TextStyle>;
}

export type { IAnimatedMaskedText };
