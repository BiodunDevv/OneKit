import {
  Canvas,
  Fill,
  ImageShader,
  makeImageFromView,
  Shader,
  type SkImage,
  Skia,
} from '@shopify/react-native-skia';
import type React from 'react';
import type { ComponentRef } from 'react';
import { memo, useCallback, useRef, useState } from 'react';
import {
  type LayoutChangeEvent,
  Platform,
  type ScaledSize,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { AURA_LIFT_SHADER, AURA_RING_SHADER } from './conf';
import { AuraLiftContext, useAuraLiftContext } from './context';
import type { IAuraLiftContext, IAuraLiftProvider } from './types';

const SHADER_SOURCE = Skia.RuntimeEffect.Make(AURA_LIFT_SHADER)!;
const RING_SOURCE = Platform.OS === 'web' ? Skia.RuntimeEffect.Make(AURA_RING_SHADER)! : null;
export const AuraLiftGlobalContextProvider: React.FC<IAuraLiftProvider> &
  React.FunctionComponent<IAuraLiftProvider> = memo<
  IAuraLiftProvider & React.ComponentProps<typeof AuraLiftGlobalContextProvider>
>(
  ({
    children,
    duration = 2000,
    style,
  }: React.ComponentProps<typeof AuraLiftGlobalContextProvider>):
    | (React.ReactNode & React.JSX.Element & React.ReactElement)
    | null => {
    const viewRef = useRef<ComponentRef<typeof View>>(null);
    const [snapshot, setSnapshot] = useState<SkImage | null>(null);
    const [isActive, setIsActive] = useState<boolean>(false);
    const [layout, setLayout] = useState<Pick<ScaledSize, 'width' | 'height'>>({
      width: 0,
      height: 0,
    });
    const overlayOpacity = useSharedValue<Required<number>>(0);
    const progress = useSharedValue<Required<number>>(0);
    const uniforms = useDerivedValue(() => ({
      iProgress: progress.value,
      iResolution: [layout.width, layout.height] as const,
    }));
    const overlayStyle = useAnimatedStyle<Required<Partial<Pick<ViewStyle, 'opacity'>>>>(() => ({
      opacity: overlayOpacity.value,
    }));
    const hideOverlay = useCallback(() => {
      setIsActive(false);
      setSnapshot(null);
    }, []);
    const toggleAuraLift = useCallback(async () => {
      if (isActive) {
        return;
      }
      if (!viewRef.current) return;
      try {
        if (!RING_SOURCE) {
          const image = await makeImageFromView(viewRef as never);
          if (!image) return;
          setSnapshot(image);
        }
        setIsActive(true);
        progress.value = 0;
        overlayOpacity.value = 1;
        progress.value = withTiming<number>(
          1,
          {
            duration: duration,
            easing: Easing.linear,
          },
          (finished: boolean | undefined) => {
            if (finished) {
              overlayOpacity.value = withTiming<number>(
                0,
                { duration: 400 },
                (fadeFinished: boolean | undefined) => {
                  if (fadeFinished) scheduleOnRN<[], void>(hideOverlay);
                },
              );
            }
          },
        );
      } catch (err) {
        console.warn('[AuraLiftContextProvider] Failed to capture view:', err);
      }
    }, [isActive, duration, progress, overlayOpacity, hideOverlay]);
    // With no picture to bend, the content itself rises with the light.
    const liftStyle = useAnimatedStyle(() => {
      const range = RING_SOURCE ? Math.sin(progress.value * Math.PI) : 0;
      return { transform: [{ translateY: -10 * range }, { scale: 1 + 0.03 * range }] };
    });
    const contextValue: IAuraLiftContext = {
      toggle: toggleAuraLift,
      isRunning: isActive,
    };
    return (
      <AuraLiftContext.Provider value={contextValue}>
        <View style={[styles.root, style]}>
          <Animated.View style={[styles.container, liftStyle]}>
            <View
              ref={viewRef}
              style={styles.container}
              collapsable={false}
              onLayout={(e: LayoutChangeEvent) => {
                const { width, height } = e.nativeEvent.layout;
                setLayout(() => ({ width, height }));
              }}
            >
              {children}
            </View>
          </Animated.View>

          {RING_SOURCE && isActive && layout.width > 0 && (
            <Animated.View style={[styles.overlay, overlayStyle]} pointerEvents="none">
              <Canvas style={{ width: layout.width, height: layout.height }}>
                <Fill>
                  <Shader source={RING_SOURCE} uniforms={uniforms} />
                </Fill>
              </Canvas>
            </Animated.View>
          )}

          {isActive && snapshot && layout.width > 0 && (
            <Animated.View style={[styles.overlay, overlayStyle]} pointerEvents="none">
              <Canvas style={{ width: layout.width, height: layout.height }}>
                <Fill>
                  <Shader source={SHADER_SOURCE} uniforms={uniforms}>
                    <ImageShader
                      image={snapshot}
                      fit="cover"
                      width={layout.width}
                      height={layout.height}
                    />
                  </Shader>
                </Fill>
              </Canvas>
            </Animated.View>
          )}
        </View>
      </AuraLiftContext.Provider>
    );
  },
);
export default memo<
  React.FC<IAuraLiftProvider> &
    React.FunctionComponent<IAuraLiftProvider> &
    React.ComponentProps<typeof AuraLiftGlobalContextProvider>
>(AuraLiftGlobalContextProvider);
export { useAuraLiftContext };

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
  },
  container: {
    flexGrow: 1,
    flexBasis: 'auto',
  },
  overlay: {
    ...(StyleSheet.absoluteFill as any),
    zIndex: 9999,
  },
});
