import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type {
  EasingFunction,
  EasingFunctionFactory,
  SharedValue,
  WithSpringConfig,
} from 'react-native-reanimated';

type TFadeState = 'from' | 'to';
type TFadeAnimation = 'timing' | 'spring';
type TFadeComponents = 'FadeComponent.From' | 'FadeComponent.To';
interface IFadeHandle {
  toggle: () => void;
  from: () => void;
  to: () => void;
  setState: (state: TFadeState, animated?: boolean) => void;
  getState: () => TFadeState;
  progress: SharedValue<number>;
}
interface IFadeContext {
  readonly progress: SharedValue<number>;
  readonly blockHiddenTouches: boolean;
}
interface IFadeComponent {
  readonly children: ReactNode;
  readonly duration?: number;
  readonly delay?: number;
  readonly easing?: EasingFunction | EasingFunctionFactory;
  readonly animation?: TFadeAnimation;
  readonly springConfig?: WithSpringConfig;
  readonly state?: TFadeState;
  readonly defaultState?: TFadeState;
  readonly onChange?: (state: TFadeState) => void;
  readonly onAnimationEnd?: (state: TFadeState) => void;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly blockHiddenTouches?: boolean;
  readonly testID?: string;
}
interface IFadeFace {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
  readonly hiddenOpacity?: number;
  readonly hiddenScale?: number;
  readonly pointerEvents?: ViewStyle['pointerEvents'];
  readonly testID?: string;
}
type IFadeFromProps = IFadeFace;
type IFadeToProps = IFadeFace;

export type {
  IFadeComponent,
  IFadeContext,
  IFadeFace,
  IFadeFromProps,
  IFadeHandle,
  IFadeToProps,
  TFadeAnimation,
  TFadeComponents,
  TFadeState,
};
