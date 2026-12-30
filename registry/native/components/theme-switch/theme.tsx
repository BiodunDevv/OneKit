import {
  Blur,
  Canvas,
  Circle,
  Group,
  Image,
  Mask,
  makeImageFromView,
  Paint,
  Path,
  Rect,
  type SkImage,
  Skia,
} from '@shopify/react-native-skia';
import type { ComponentRef } from 'react';
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { PixelRatio, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  type SharedValue,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { palette } from '../../styles/colors';
import {
  DEFAULT_ANIMATION_DURATION,
  DEFAULT_ANIMATION_TYPE,
  DEFAULT_EASING,
  DEFAULT_MASK_BLUR,
  DEFAULT_SLAT_COUNT,
  DEFAULT_SWITCH_DELAY,
} from './conf';
import { getEasingFunction, getMaxRadius, wait } from './helpers';
import {
  AnimationType,
  type IThemeOptions,
  ThemeMode,
  type ThemeSwitcherProps,
  type ThemeSwitcherRef,
} from './types';

interface Snapshot {
  readonly image: SkImage;
  readonly type: AnimationType;
  readonly originX: number;
  readonly originY: number;
  readonly maxRadius: number;
  readonly width: number;
  readonly height: number;
}
export const ThemeSwitcher = forwardRef<ThemeSwitcherRef, ThemeSwitcherProps>(
  (
    {
      theme,
      onThemeChange,
      children,
      animationDuration = DEFAULT_ANIMATION_DURATION,
      animationType = DEFAULT_ANIMATION_TYPE,
      style,
      onAnimationStart,
      onAnimationComplete,
      switchDelay = DEFAULT_SWITCH_DELAY,
      easing = DEFAULT_EASING,
    },
    ref,
  ) => {
    const pd = PixelRatio.get();
    const viewRef = useRef<ComponentRef<typeof View>>(null);
    const { width, height } = useWindowDimensions();
    const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
    const progress = useSharedValue(0);
    const busyRef = useRef(false);
    const mountedRef = useRef(true);
    const snapshotRef = useRef<SkImage | null>(null);
    useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
        snapshotRef.current?.dispose();
        snapshotRef.current = null;
      };
    }, []);
    const animateThemeChange = useCallback(
      async (options?: IThemeOptions): Promise<void> => {
        if (busyRef.current) return;
        busyRef.current = true;
        const type = options?.animationType ?? animationType;
        const duration = options?.animationDuration ?? animationDuration;
        const easingFn = getEasingFunction(options?.easing ?? easing);
        const originX = options?.touchX ?? width / 2;
        const originY = options?.touchY ?? height / 2;
        const finish = (): void => {
          busyRef.current = false;
          onAnimationComplete?.();
        };
        const nextTheme: ThemeMode = theme === ThemeMode.Dark ? ThemeMode.Light : ThemeMode.Dark;
        onAnimationStart?.();
        if (Platform.OS === 'web') {
          await revealOnWeb(
            () => onThemeChange(nextTheme),
            webClips(type, originX, originY),
            duration,
          );
          finish();
          return;
        }
        let image: SkImage | null = null;
        try {
          image = await makeImageFromView(viewRef as never);
        } catch {
          image = null;
        }
        if (!mountedRef.current) {
          image?.dispose();
          busyRef.current = false;
          return;
        }
        if (!image) {
          onThemeChange(nextTheme);
          finish();
          return;
        }
        progress.value = 0;
        snapshotRef.current = image;
        setSnapshot({
          image,
          type,
          originX,
          originY,
          maxRadius: getMaxRadius(originX, originY, width, height),
          width,
          height,
        });
        await wait(switchDelay);
        if (!mountedRef.current) return;
        onThemeChange(nextTheme);
        progress.value = withTiming(1, { duration, easing: easingFn });
        await wait(duration);
        if (!mountedRef.current) return;
        setSnapshot(null);
        finish();
        await wait(50);
        if (snapshotRef.current === image) {
          image.dispose();
          snapshotRef.current = null;
        }
      },
      [
        animationDuration,
        animationType,
        easing,
        height,
        onAnimationComplete,
        onAnimationStart,
        onThemeChange,
        progress,
        switchDelay,
        theme,
        width,
      ],
    );
    useImperativeHandle(ref, () => ({ animate: animateThemeChange }), [animateThemeChange]);
    return (
      <View style={[styles.container, style]} ref={viewRef} collapsable={false}>
        {children}

        {snapshot && (
          <>
            <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
              <Mask mode="luminance" mask={<ThemeMask {...snapshot} progress={progress} />}>
                <Image
                  image={snapshot.image}
                  x={0}
                  y={0}
                  width={snapshot.image.width() / pd}
                  height={snapshot.image.height() / pd}
                />
              </Mask>
            </Canvas>

            <View style={StyleSheet.absoluteFill} onStartShouldSetResponder={returnTrue} />
          </>
        )}
      </View>
    );
  },
);
const returnTrue = (): boolean => true;
/** The shape the new theme opens with on web, before and after. */
const webClips = (type: AnimationType, x: number, y: number): [string, string] => {
  const all = 'inset(0 0 0 0)';
  const slats = (open: number, upright: boolean) =>
    `polygon(${Array.from({ length: DEFAULT_SLAT_COUNT }, (_, i) => {
      const from = (i * 100) / DEFAULT_SLAT_COUNT;
      const to = from + (open * 100) / DEFAULT_SLAT_COUNT;
      const corners = [
        [from, 0],
        [to, 0],
        [to, 100],
        [from, 100],
        [from, 0],
      ];
      return corners.map(([a, b]) => (upright ? `${a}% ${b}%` : `${b}% ${a}%`)).join(', ');
    }).join(', ')})`;
  switch (type) {
    case AnimationType.Wipe:
    case AnimationType.WipeUp:
      return ['inset(100% 0 0 0)', all];
    case AnimationType.WipeDown:
      return ['inset(0 0 100% 0)', all];
    case AnimationType.WipeRight:
      return ['inset(0 100% 0 0)', all];
    case AnimationType.Blinds:
      return [slats(0, true), slats(1, true)];
    case AnimationType.BlindsHorizontal:
      return [slats(0, false), slats(1, false)];
    default:
      return [`circle(0% at ${x}px ${y}px)`, `circle(150% at ${x}px ${y}px)`];
  }
};
/** Web has no snapshot, so the browser's view transition does the reveal. */
const revealOnWeb = async (change: () => void, clips: [string, string], duration: number) => {
  if (
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    change();
    return;
  }
  const style = document.createElement('style');
  style.textContent =
    '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}';
  document.head.append(style);
  const transition = document.startViewTransition(async () => {
    change();
    await wait(50);
  });
  try {
    await transition.ready;
    document.documentElement.animate(
      { clipPath: clips },
      {
        duration,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'both',
        pseudoElement: '::view-transition-new(root)',
      },
    );
    await transition.finished;
  } catch {
    // The browser skipped the animation; the theme still changed.
  }
  style.remove();
};
const ThemeMask: React.FC<
  Omit<Snapshot, 'image'> & {
    progress: SharedValue<number>;
  }
> = ({ type, originX, originY, maxRadius, width, height, progress }) => {
  const grow = useDerivedValue(() => progress.value * maxRadius);
  const shrink = useDerivedValue(() => (1 - progress.value) * maxRadius);
  const spanX = useDerivedValue(() => progress.value * width);
  const spanY = useDerivedValue(() => progress.value * height);
  const trailX = useDerivedValue(() => (1 - progress.value) * width);
  const trailY = useDerivedValue(() => (1 - progress.value) * height);
  const slatWidth = width / DEFAULT_SLAT_COUNT;
  const slatHeight = height / DEFAULT_SLAT_COUNT;
  const slatSpanX = useDerivedValue(() => progress.value * slatWidth);
  const slatSpanY = useDerivedValue(() => progress.value * slatHeight);
  const slats = React.useMemo(() => Array.from({ length: DEFAULT_SLAT_COUNT }, (_, i) => i), []);
  const curtainX = useDerivedValue(() => (width - progress.value * width) / 2);
  const irisSide = useDerivedValue(() => (progress.value * (width + height) * 1.05) / Math.SQRT2);
  const irisX = useDerivedValue(() => originX - irisSide.value / 2);
  const irisY = useDerivedValue(() => originY - irisSide.value / 2);
  const clockPath = useDerivedValue(() => {
    const path = Skia.PathBuilder.Make();
    const oval = Skia.XYWHRect(
      originX - maxRadius,
      originY - maxRadius,
      maxRadius * 2,
      maxRadius * 2,
    );
    path.moveTo(originX, originY);
    path.arcToOval(oval, -90, 360 * progress.value, false);
    path.close();
    return path.detach();
  });
  const full = <Rect x={0} y={0} width={width} height={height} color={palette.paper} />;
  switch (type) {
    case AnimationType.Circular:
      return (
        <Group>
          {full}
          <Circle cx={originX} cy={originY} r={grow} color={palette.ink} />
        </Group>
      );
    case AnimationType.CircularInverted:
      return (
        <Group>
          <Circle cx={originX} cy={originY} r={shrink} color={palette.paper} />
        </Group>
      );
    case AnimationType.CircularBlur: {
      const pad = DEFAULT_MASK_BLUR * 3;
      return (
        <Group
          layer={
            <Paint>
              <Blur blur={DEFAULT_MASK_BLUR} />
            </Paint>
          }
        >
          <Rect
            x={-pad}
            y={-pad}
            width={width + pad * 2}
            height={height + pad * 2}
            color={palette.paper}
          />
          <Circle cx={originX} cy={originY} r={grow} color={palette.ink} />
        </Group>
      );
    }
    case AnimationType.Wipe:
      return (
        <Group>
          {full}
          <Rect x={0} y={0} width={spanX} height={height} color={palette.ink} />
        </Group>
      );
    case AnimationType.WipeRight:
      return (
        <Group>
          {full}
          <Rect x={trailX} y={0} width={width} height={height} color={palette.ink} />
        </Group>
      );
    case AnimationType.WipeDown:
      return (
        <Group>
          {full}
          <Rect x={0} y={0} width={width} height={spanY} color={palette.ink} />
        </Group>
      );
    case AnimationType.WipeUp:
      return (
        <Group>
          {full}
          <Rect x={0} y={trailY} width={width} height={height} color={palette.ink} />
        </Group>
      );
    case AnimationType.Blinds:
      return (
        <Group>
          {full}
          {slats.map((i) => (
            <Rect
              key={i}
              x={i * slatWidth}
              y={0}
              width={slatSpanX}
              height={height}
              color={palette.ink}
            />
          ))}
        </Group>
      );
    case AnimationType.BlindsHorizontal:
      return (
        <Group>
          {full}
          {slats.map((i) => (
            <Rect
              key={i}
              x={0}
              y={i * slatHeight}
              width={width}
              height={slatSpanY}
              color={palette.ink}
            />
          ))}
        </Group>
      );
    case AnimationType.Curtain:
      return (
        <Group>
          {full}
          <Rect x={curtainX} y={0} width={spanX} height={height} color={palette.ink} />
        </Group>
      );
    case AnimationType.Iris:
      return (
        <Group>
          {full}
          <Group transform={[{ rotate: Math.PI / 4 }]} origin={{ x: originX, y: originY }}>
            <Rect x={irisX} y={irisY} width={irisSide} height={irisSide} color={palette.ink} />
          </Group>
        </Group>
      );
    case AnimationType.Fade:
      return (
        <Group>
          {full}
          <Group opacity={progress}>
            <Rect x={0} y={0} width={width} height={height} color={palette.ink} />
          </Group>
        </Group>
      );
    case AnimationType.ClockWipe:
      return (
        <Group>
          {full}
          <Path path={clockPath} color={palette.ink} />
        </Group>
      );
    default:
      return (
        <Group>
          {full}
          <Rect x={0} y={0} width={spanX} height={height} color={palette.ink} />
        </Group>
      );
  }
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
