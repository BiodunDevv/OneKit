import {
  Canvas,
  Fill,
  ImageShader,
  Shader,
  type SkImage,
  Skia,
  type Uniforms,
} from '@shopify/react-native-skia';
import type React from 'react';
import type { ComponentRef } from 'react';
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { DEFAULTS } from './conf';
import { SHOCKWAVE_RING_SHADER_SOURCE, SHOCKWAVE_SHADER_SOURCE } from './const';
import type {
  IShockwaveContext,
  IShockwaveProps,
  IShockwaveSlotProps,
  ShockwaveValue,
} from './types';
import { snapshotPair } from './utils';

const shader = Skia.RuntimeEffect.Make(SHOCKWAVE_SHADER_SOURCE);
const ringShader =
  Platform.OS === 'web' ? Skia.RuntimeEffect.Make(SHOCKWAVE_RING_SHADER_SOURCE) : null;
const ShockwaveContext = createContext<IShockwaveContext | null>(null);
const useShockwaveContext = (): IShockwaveContext => {
  const ctx = useContext(ShockwaveContext);
  if (!ctx) throw new Error('Shockwave.Transition.* must be rendered inside <Shockwave>');
  return ctx;
};
const OFFSCREEN_OFFSET = 100000;
const Slot = ({ name, children, style }: IShockwaveSlotProps & { name: ShockwaveValue }) => {
  const { fromRef, toRef, activeValue, isTransitioning, incoming, progress, origin, reach } =
    useShockwaveContext();
  const isActive = activeValue === name;
  const isIncoming = incoming === name;
  const reveal = useAnimatedStyle(
    () =>
      Platform.OS === 'web'
        ? ({
            clipPath: isIncoming
              ? `circle(${progress.value * reach}px at ${origin.x}px ${origin.y}px)`
              : 'none',
          } as object)
        : {},
    [isIncoming, origin.x, origin.y, reach],
  );
  return (
    <Animated.View
      ref={name === 'from' ? fromRef : toRef}
      collapsable={false}
      pointerEvents={isActive && !isTransitioning ? 'auto' : 'none'}
      style={[
        StyleSheet.absoluteFill,
        {
          zIndex: isIncoming ? 3 : isActive ? 2 : 1,
          transform: [{ translateX: isActive || isIncoming ? 0 : OFFSCREEN_OFFSET }],
        },
        style,
        reveal,
      ]}
    >
      {children}
    </Animated.View>
  );
};
const From: React.FC<IShockwaveSlotProps> = memo<IShockwaveSlotProps>((props) => (
  <Slot name="from" {...props} />
));
const To: React.FC<IShockwaveSlotProps> = memo<IShockwaveSlotProps>((props) => (
  <Slot name="to" {...props} />
));
const Transition = { From, To } as const;
const ShockwaveRoot: React.MemoExoticComponent<React.FC<IShockwaveProps>> = memo(
  ({
    value,
    width = DEFAULTS.WIDTH,
    height = DEFAULTS.HEIGHT,
    duration = DEFAULTS.DURATION,
    origin,
    shockStrength = DEFAULTS.SHOCK_STRENGTH,
    lensingSpread = DEFAULTS.LENSING_SPREAD,
    style,
    children,
    onTransitionEnd,
  }: IShockwaveProps): React.JSX.Element & React.ReactNode & React.ReactElement => {
    const fromRef = useRef<ComponentRef<typeof View> | null>(null);
    const toRef = useRef<ComponentRef<typeof View> | null>(null);
    const prevValueRef = useRef<ShockwaveValue>(value);
    const [activeValue, setActiveValue] = useState<ShockwaveValue>(value);
    const [snapshots, setSnapshots] = useState<{
      from: SkImage;
      to: SkImage;
    } | null>(null);
    const [incoming, setIncoming] = useState<ShockwaveValue | null>(null);
    const progress = useSharedValue<number>(0);
    const finishTransition = useCallback(
      (next: ShockwaveValue) => {
        setActiveValue(next);
        setSnapshots(null);
        setIncoming(null);
        onTransitionEnd?.(next);
      },
      [onTransitionEnd],
    );
    useEffect(() => {
      if (value === prevValueRef.current) return;
      const prev = prevValueRef.current;
      const next = value;
      prevValueRef.current = value;
      let cancelled = false;
      if (ringShader) {
        progress.value = 0;
        // A tap during a wave starts from the view that was arriving.
        setActiveValue(prev);
        setIncoming(next);
        progress.value = withTiming(1, { duration, easing: Easing.out(Easing.quad) }, (done) => {
          if (done) scheduleOnRN(finishTransition, next);
        });
        return;
      }
      (async () => {
        const pair = await snapshotPair(
          fromRef as React.RefObject<ComponentRef<typeof View>>,
          toRef as React.RefObject<ComponentRef<typeof View>>,
          prev,
          next,
        );
        if (cancelled) return;
        if (!pair) {
          setActiveValue(next);
          return;
        }
        setSnapshots(pair);
        progress.value = 0;
        progress.value = withTiming(1, { duration, easing: Easing.linear }, (done) => {
          if (done) scheduleOnRN(finishTransition, next);
        });
      })();
      return () => {
        cancelled = true;
      };
    }, [value, duration, finishTransition, progress]);
    const ox = origin?.x ?? width / 2;
    const oy = origin?.y ?? height / 2;
    const reach = Math.hypot(Math.max(ox, width - ox), Math.max(oy, height - oy));
    const ringUniforms = useDerivedValue<Uniforms>(() => ({
      iMouse: [ox, oy],
      iRadius: progress.value * reach,
      iTime: progress.value,
    }));
    const uniforms = useDerivedValue<Uniforms>(() => ({
      iResolution: [width, height],
      iTime: progress.value,
      iMouse: [ox, oy],
      uShockStrength: shockStrength,
      uLensingSpread: lensingSpread,
    }));
    const ctxValue = useMemo<IShockwaveContext>(
      () => ({
        fromRef,
        toRef,
        activeValue,
        isTransitioning: snapshots !== null || incoming !== null,
        incoming,
        progress,
        origin: { x: ox, y: oy },
        reach,
      }),
      [activeValue, snapshots, incoming, progress, ox, oy, reach],
    );
    return (
      <View style={[styles.wrapper, { width, height }, style]}>
        <ShockwaveContext.Provider value={ctxValue}>{children}</ShockwaveContext.Provider>
        {incoming && ringShader && (
          <Canvas
            style={StyleSheet.flatten([
              StyleSheet.absoluteFill,
              styles.canvasOverlay,
              { pointerEvents: 'none' },
            ])}
          >
            <Fill>
              <Shader source={ringShader} uniforms={ringUniforms} />
            </Fill>
          </Canvas>
        )}
        {snapshots && shader && (
          <Canvas
            style={StyleSheet.flatten([StyleSheet.absoluteFill, styles.canvasOverlay])}
            pointerEvents="none"
          >
            <Fill>
              <Shader source={shader} uniforms={uniforms}>
                <ImageShader
                  image={snapshots.from}
                  fit="cover"
                  rect={{ x: 0, y: 0, width, height }}
                />
                <ImageShader
                  image={snapshots.to}
                  fit="cover"
                  rect={{ x: 0, y: 0, width, height }}
                />
              </Shader>
            </Fill>
          </Canvas>
        )}
      </View>
    );
  },
);
const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  canvasOverlay: {
    zIndex: 4,
  },
});
const Shockwave = Object.assign(ShockwaveRoot, { Transition });

export type {
  IShockwaveContext,
  IShockwaveOrigin,
  IShockwaveProps,
  IShockwaveSlotProps,
  ShockwaveValue,
} from './types';
export { Shockwave };
export default Shockwave;
