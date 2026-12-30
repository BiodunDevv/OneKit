import { type Ref, useEffect, useState } from 'react';
import {
  type ColorValue,
  Pressable,
  type PressableProps,
  StyleSheet,
  View,
  type ViewInstance,
} from 'react-native';
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useResolveClassNames } from 'uniwind';
import { usePressScale } from '../../hooks/use-press-scale';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { RollText } from '../../primitives/roll-text';
import { EASE_IN, EASE_OUT, motion } from '../../styles/motion';

const BELL = 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9';
const CLAPPER = 'M10.3 21a1.94 1.94 0 0 0 3.4 0';
const WAVE_LEFT = 'M3.5 3.5A9 9 0 0 0 1.5 9';
const WAVE_RIGHT = 'M20.5 3.5A9 9 0 0 1 22.5 9';
const ICON = 22;
const UNIT = ICON / 24;

const SWING_STEPS = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];
const SWING = [0, 18, -14, 10, -6, 3, 0];
const CLAPPER_STEPS = [0, 0.2, 0.4, 0.6, 0.8, 1];
const CLAPPER_X = [0, -2.5, 2.2, -1.4, 0.8, 0];
const RING_MS = 800;
const NOD_STEPS = [0, 1 / 3, 2 / 3, 1];
const NOD = [0, -7, 3, 0];
const NOD_MS = 400;
const WAVE_MS = 600;
const BUMP = { duration: 160, easing: EASE_OUT };
const EXIT = { duration: 180, easing: EASE_IN };
const HIT_SLOP = { top: 4, bottom: 4, left: 4, right: 4 };

export type NotificationBellLabels = {
  notifications: string;
  unread: string;
};

export const notificationBellLabels: NotificationBellLabels = {
  notifications: 'Notifications',
  unread: 'Notifications, {count} unread',
};

export type NotificationBellProps = Omit<
  PressableProps,
  'children' | 'style' | 'onPress' | 'disabled'
> & {
  count?: number;
  defaultCount?: number;
  onCountChange?: (count: number) => void;
  max?: number;
  disabled?: boolean;
  disableAnimation?: boolean;
  labels?: Partial<NotificationBellLabels>;
  className?: string;
  ref?: Ref<ViewInstance>;
};

export function NotificationBell({
  count: countProp,
  defaultCount = 0,
  onCountChange,
  max = 9,
  disabled = false,
  disableAnimation = false,
  labels,
  className = '',
  accessibilityLabel,
  accessibilityState,
  onPressIn,
  onPressOut,
  ref,
  ...props
}: NotificationBellProps) {
  const text = { ...notificationBellLabels, ...labels };
  const [internal, setInternal] = useState(defaultCount);
  const count = countProp ?? internal;
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const press = usePressScale(animate && !disabled, 0.92);

  const [seen, setSeen] = useState(count);
  const [rings, setRings] = useState(0);
  const [bumps, setBumps] = useState(0);
  const [nods, setNods] = useState(0);
  const [lastShown, setLastShown] = useState(count);
  if (seen !== count) {
    if (count > seen) {
      setRings((value) => value + 1);
      if (seen > 0) setBumps((value) => value + 1);
    } else if (count === 0) {
      setNods((value) => value + 1);
    }
    if (count > 0) setLastShown(count);
    setSeen(count);
  }

  const { color: foreground } = useResolveClassNames('text-foreground');
  const { backgroundColor: ring } = useResolveClassNames('bg-background');

  const swing = useSharedValue(0);
  const nod = useSharedValue(0);
  const waves = useSharedValue(0);
  const badge = useSharedValue(count > 0 ? 1 : 0);
  const bump = useSharedValue(1);

  useEffect(() => {
    if (rings === 0 || !animate) return;
    swing.value = 0;
    swing.value = withTiming(1, { duration: RING_MS, easing: EASE_OUT });
    waves.value = 0;
    waves.value = withTiming(1, { duration: WAVE_MS, easing: EASE_OUT });
  }, [animate, rings, swing, waves]);

  useEffect(() => {
    if (nods === 0 || !animate) return;
    nod.value = 0;
    nod.value = withTiming(1, { duration: NOD_MS, easing: EASE_OUT });
  }, [animate, nod, nods]);

  useEffect(() => {
    if (bumps === 0 || !animate) return;
    bump.value = withSequence(withTiming(1.25, BUMP), withTiming(1, BUMP));
  }, [animate, bump, bumps]);

  useEffect(() => {
    const on = count > 0 ? 1 : 0;
    if (!animate) {
      badge.value = on;
      return;
    }
    badge.value = on ? withSpring(1, motion.press) : withTiming(0, EXIT);
  }, [animate, badge, count]);

  const bellStyle = useAnimatedStyle(() => {
    const rotate =
      swing.value > 0 && swing.value < 1
        ? interpolate(swing.value, SWING_STEPS, SWING)
        : interpolate(nod.value, NOD_STEPS, NOD);
    return { transform: [{ rotate: `${rotate}deg` }] };
  });
  const clapperStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: interpolate(swing.value, CLAPPER_STEPS, CLAPPER_X) * UNIT,
        },
      ],
    };
  });
  const badgeStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, badge.value * 2),
    transform: [
      { translateX: (1 - badge.value) * -6 },
      { translateY: (1 - badge.value) * 6 },
      { scale: badge.value * bump.value },
    ],
  }));

  const shown = lastShown > max ? `${max}+` : String(lastShown);

  return (
    <Animated.View style={press.style} className="self-start">
      <Pressable
        {...props}
        ref={ref}
        disabled={disabled}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={
          accessibilityLabel ??
          (count > 0 ? text.unread.replace('{count}', String(count)) : text.notifications)
        }
        accessibilityState={{ ...accessibilityState, disabled }}
        onPressIn={(event) => {
          press.onPressIn();
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          press.onPressOut();
          onPressOut?.(event);
        }}
        onPress={() => {
          if (count === 0) return;
          if (countProp === undefined) setInternal(0);
          onCountChange?.(0);
        }}
        className={`size-11 items-center justify-center rounded-full border border-border-strong ${disabled ? 'opacity-50' : ''} ${className}`}
      >
        <View style={styles.icon}>
          <Waves progress={waves} color={foreground} />
          <Animated.View style={[styles.bell, bellStyle]}>
            <Svg width={ICON} height={ICON} viewBox="0 0 24 24" fill="none">
              <Path
                d={BELL}
                stroke={foreground}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
            <Animated.View style={[StyleSheet.absoluteFill, clapperStyle]}>
              <Svg width={ICON} height={ICON} viewBox="0 0 24 24" fill="none">
                <Path d={CLAPPER} stroke={foreground} strokeWidth={2} strokeLinecap="round" />
              </Svg>
            </Animated.View>
          </Animated.View>
        </View>
        <Animated.View
          pointerEvents="none"
          style={[styles.badge, { borderColor: ring }, badgeStyle]}
          className="bg-destructive"
        >
          <RollText
            text={shown}
            reduce={!animate}
            className="text-[11px] font-semibold text-on-primary"
          />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

function Waves({
  progress,
  color,
}: {
  progress: SharedValue<number>;
  color: ColorValue | undefined;
}) {
  const left = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.35, 1], [0, 0.8, 0]),
    transform: [{ translateX: -1.5 * UNIT * progress.value * 2 }],
  }));
  const right = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.35, 1], [0, 0.8, 0]),
    transform: [{ translateX: 1.5 * UNIT * progress.value * 2 }],
  }));
  return (
    <>
      {[
        { d: WAVE_LEFT, style: left },
        { d: WAVE_RIGHT, style: right },
      ].map((wave) => (
        <Animated.View key={wave.d} style={[StyleSheet.absoluteFill, wave.style]}>
          <Svg width={ICON} height={ICON} viewBox="0 0 24 24" fill="none">
            <Path d={wave.d} stroke={color} strokeWidth={2} strokeLinecap="round" />
          </Svg>
        </Animated.View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  icon: { width: ICON, height: ICON },
  bell: { width: ICON, height: ICON, transformOrigin: 'top' },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    transformOrigin: 'bottom left',
  },
});
