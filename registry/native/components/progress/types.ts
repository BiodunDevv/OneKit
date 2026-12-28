import type { TextStyle, ViewStyle } from 'react-native';
export interface AnimatedProgressBarProps {
  progress: number;
  animationDuration?: number;
  width?: number | string;
  height?: number;
  progressColor?: string;
  trackColor?: string;
  borderRadius?: number;
  showPercentage?: boolean;
  percentagePosition?: 'left' | 'right' | 'top' | 'bottom' | 'inside';
  percentageTextStyle?: TextStyle;
  containerStyle?: ViewStyle;
  formatPercentage?: (value: number) => string;
  indeterminate?: boolean;
  pulsate?: boolean;
  useGradient?: boolean;
  gradientColors?: string[];
  onAnimationComplete?: () => void;
}
