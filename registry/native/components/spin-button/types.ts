import type { StyleProp, TextStyle } from 'react-native';
import type { SharedValue, WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';

interface AnimationConfig {
  readonly spring: WithSpringConfig;
  readonly timing: WithTimingConfig;
  readonly characterDelay: number;
  readonly characterEnterDuration: number;
  readonly characterExitDuration: number;
  readonly buttonTransitionDuration: number;
  readonly buttonPressDuration: number;
  readonly buttonReleaseDuration: number;
  readonly spinnerEnterDuration: number;
  readonly spinnerExitDuration: number;
  readonly colorTransitionDuration: number;
}
interface CharacterAnimationParams {
  readonly opacity: number;
  readonly translateY: number;
  readonly scale: number;
}
interface ButtonColors {
  readonly idle: {
    readonly background: string;
    readonly text: string;
  };
  readonly active: {
    readonly background: string;
    readonly text: string;
  };
}
interface SpinnerConfig {
  readonly size: number;
  readonly strokeWidth: number;
  readonly color: string;
  readonly containerSize: number;
  readonly containerBackground: string;
  readonly duration: number;
  readonly arc: number;
  readonly position: {
    readonly right: number;
    readonly bottom: number;
  };
}
interface ButtonStyleConfig {
  readonly paddingHorizontal: number;
  readonly paddingVertical: number;
  readonly borderRadius: number;
  readonly fontSize: number;
  readonly fontWeight: TextStyle['fontWeight'];
}
interface SpinButtonProps {
  readonly idleText?: string;
  readonly activeText?: string;
  readonly colors?: Partial<ButtonColors>;
  readonly animationConfig?: Partial<AnimationConfig>;
  readonly spinnerConfig?: Partial<SpinnerConfig>;
  readonly buttonStyle?: Partial<ButtonStyleConfig>;
  readonly onPress?: (isActive: boolean) => void;
  readonly onStateChange?: (isActive: boolean) => void;
  readonly initialState?: boolean;
  readonly disabled?: boolean;
  readonly controlled?: boolean;
  readonly isActive?: boolean;
}
type CharacterMode = 'enter' | 'exit';
interface CharacterTimeline {
  readonly delay: number;
  readonly exitSpan: number;
  readonly enterSpan: number;
  readonly enterOffset: number;
}
interface CharacterProps {
  readonly char: string;
  readonly style: StyleProp<TextStyle>;
  readonly progress: SharedValue<number>;
  readonly colorProgress: SharedValue<number>;
  readonly start: number;
  readonly end: number;
  readonly mode: CharacterMode;
  readonly idleColor: string;
  readonly activeColor: string;
  readonly enterInitial: CharacterAnimationParams;
  readonly exitFinal: CharacterAnimationParams;
}
interface LabelLayerProps {
  readonly text: string;
  readonly style: StyleProp<TextStyle>;
  readonly progress: SharedValue<number>;
  readonly colorProgress: SharedValue<number>;
  readonly timeline: CharacterTimeline;
  readonly mode: CharacterMode;
  readonly idleColor: string;
  readonly activeColor: string;
  readonly enterInitial: CharacterAnimationParams;
  readonly exitFinal: CharacterAnimationParams;
}

export type {
  AnimationConfig,
  ButtonColors,
  ButtonStyleConfig,
  CharacterAnimationParams,
  CharacterMode,
  CharacterProps,
  CharacterTimeline,
  LabelLayerProps,
  SpinButtonProps,
  SpinnerConfig,
};
