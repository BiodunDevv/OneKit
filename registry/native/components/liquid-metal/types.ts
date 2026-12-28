import type { DataSourceParam } from '@shopify/react-native-skia';
import type { StyleProp, ViewStyle } from 'react-native';

interface ILiquidMetal {
  source?: DataSourceParam;
  width?: number;
  height?: number;
  lightColor?: string;
  darkColor?: string;
  patternScale?: number;
  refraction?: number;
  edge?: number;
  patternBlur?: number;
  liquid?: number;
  speed?: number;
  edgeRadius?: number;
  rotation?: number;
  noiseStrength?: number;
  noiseScale?: number;
  bulgeStrength?: number;
  stripeWarp?: number;
  edgeSoftness?: number;
  paused?: boolean;
  style?: StyleProp<ViewStyle>;
}

export type { ILiquidMetal };
