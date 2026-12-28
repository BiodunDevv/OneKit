import type { SkImage } from '@shopify/react-native-skia';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type Fit = 'cover' | 'contain' | 'fill' | 'fitWidth' | 'fitHeight' | 'none';
interface IMenuItem {
  image: string;
  title?: string;
  description?: string;
  data?: unknown;
}
interface IMenuState {
  activeItem: IMenuItem | null;
  activeIndex: number;
  isMoving: boolean;
}
interface IInfiniteMenu {
  items: IMenuItem[];
  readonly scale?: number;
  readonly projectionScale?: number;
  readonly backgroundColor?: string;
  readonly style?: StyleProp<ViewStyle>;
  readonly subdivisions?: number;
  readonly sphereRadius?: number;
  readonly cameraDistance?: number;
  readonly discSize?: number;
  readonly opacityRange?: readonly [number, number];
  readonly depthScaleRange?: readonly [number, number];
  readonly placeholderColor?: string;
  readonly imageFit?: Fit;
  readonly discBorderWidth?: number;
  readonly discBorderColor?: string;
  readonly minDiscRadius?: number;
  readonly gesturesEnabled?: boolean;
  readonly dragSensitivity?: number;
  readonly dragAmplification?: number;
  readonly inertia?: number;
  readonly snapEnabled?: boolean;
  readonly snapStrength?: number;
  readonly zoomOnDrag?: number;
  readonly autoRotateSpeed?: number;
  readonly onActiveItemChange?: (item: IMenuItem, index: number) => void;
  readonly onItemPress?: (item: IMenuItem, index: number) => void;
  readonly renderOverlay?: (state: IMenuState) => ReactNode;
  readonly overlayFadeInDuration?: number;
  readonly overlayFadeOutDuration?: number;
  readonly overlayRestingScale?: number;
}
interface IDisc {
  screenX: number;
  screenY: number;
  radius: number;
  alpha: number;
  z: number;
  itemIndex: number;
}
interface IDiscComponent {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  image: SkImage | null;
  fit?: Fit;
  placeholderColor?: string;
  borderWidth?: number;
  borderColor?: string;
  minRadius?: number;
}

export type { Fit, IDisc, IDiscComponent, IInfiniteMenu, IMenuItem, IMenuState };
