import { type StyleProp, StyleSheet, type ViewStyle } from 'react-native';
import { palette } from '../../styles/colors';
import { MAX_STOPS } from './conf';
import type { MetalStop } from './types';

const hexToRgb = <T extends string>(hex: T): [number, number, number] => {
  const normalized =
    hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
  return result
    ? [parseInt(result[1], 16) / 255, parseInt(result[2], 16) / 255, parseInt(result[3], 16) / 255]
    : [0, 0, 0];
};
const degreesToRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};
const resolvePalette = (colors: readonly MetalStop[]): number[] => {
  const stops = colors.slice(0, MAX_STOPS);
  const last = stops[stops.length - 1] ?? palette.hexffffff;
  return Array.from({ length: MAX_STOPS }, (_, index) => {
    const stop = stops[index] ?? last;
    return typeof stop === 'string'
      ? [...hexToRgb<string>(stop), 1]
      : [...hexToRgb<string>(stop.color), stop.alpha];
  }).flat();
};
const resolveRadius = (
  radius: number | undefined,
  width: number,
  height: number,
  ...styles: StyleProp<ViewStyle>[]
): number => {
  const inherited = styles.reduce<number | undefined>((found, style) => {
    if (found != null) {
      return found;
    }
    const flattened = StyleSheet.flatten(style);
    return typeof flattened?.borderRadius === 'number' ? flattened.borderRadius : undefined;
  }, undefined);
  return Math.max(Math.min(radius ?? inherited ?? 0, Math.min(width, height) / 2), 0);
};

export { degreesToRadians, hexToRgb, resolvePalette, resolveRadius };
