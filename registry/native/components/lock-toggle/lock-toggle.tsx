import { type ReactNode, type Ref, useEffect, useState } from 'react';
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
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useResolveClassNames } from 'uniwind';
import { usePressScale } from '../../hooks/use-press-scale';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { RollText } from '../../primitives/roll-text';
import { EASE_IN_OUT, EASE_OUT } from '../../styles/motion';

const SHACKLE = 'M8 11V7a4 4 0 0 1 8 0v4';
const ICON = 18;
const UNIT = ICON / 24;
const LIFT = -3.5;
const SWING = -34;
const SEAT = 1;
const CLOSE_STEPS = [0, 0.42, 0.7, 1];
const CLOSE_Y = [LIFT, LIFT, SEAT, 0];
const CLOSE_ROTATE = [SWING, 0, 0, 0];
const CLOSE_MS = 500;
const OPEN_STEPS = [0, 0.14, 0.42, 1];
const OPEN_Y = [0, 0.75, LIFT, LIFT];
const OPEN_ROTATE = [0, 0, 0, SWING];
const OPEN_MS = 460;
const KNOCK_STEPS = [0, 0.62, 0.78, 1];
const KNOCK_Y = [0, 0, 0.75, 0];
const FILL = { duration: 200, easing: EASE_OUT };
const FILL_DELAY = 300;
const TWIST = { duration: 170, easing: EASE_IN_OUT };
const TWIST_DELAY = 340;
const HIT_SLOP = { top: 6, bottom: 6, left: 6, right: 6 };

export type LockToggleLabels = {
  lock: string;
  locked: string;
  unlocked: string;
};

export const lockToggleLabels: LockToggleLabels = {
  lock: 'Lock',
  locked: 'Locked',
  unlocked: 'Unlocked',
};

export type LockToggleProps = Omit<
  PressableProps,
  'children' | 'style' | 'onPress' | 'disabled'
> & {
  locked?: boolean;
  defaultLocked?: boolean;
  onLockedChange?: (locked: boolean) => void;
  showLabel?: boolean;
  disabled?: boolean;
  disableAnimation?: boolean;
  labels?: Partial<LockToggleLabels>;
  className?: string;
  ref?: Ref<ViewInstance>;
};

export function LockToggle({
  locked: lockedProp,
  defaultLocked = true,
  onLockedChange,
  showLabel = true,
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
}: LockToggleProps) {
  const text = { ...lockToggleLabels, ...labels };
  const [internal, setInternal] = useState(defaultLocked);
  const locked = lockedProp ?? internal;
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const press = usePressScale(animate && !disabled, 0.95);

  const { color: primary } = useResolveClassNames('text-primary');
  const { color: muted } = useResolveClassNames('text-muted');
  const { color: background } = useResolveClassNames('text-background');
  const ink = locked ? primary : muted;

  const run = useSharedValue(1);
  const closing = useSharedValue(locked ? 1 : 0);
  const fill = useSharedValue(locked ? 1 : 0);
  const twist = useSharedValue(0);

  useEffect(() => {
    closing.value = locked ? 1 : 0;
    if (!animate) {
      run.value = 1;
      fill.value = locked ? 1 : 0;
      twist.value = 0;
      return;
    }
    run.value = 0;
    run.value = withTiming(1, {
      duration: locked ? CLOSE_MS : OPEN_MS,
      easing: EASE_OUT,
    });
    fill.value = locked ? withDelay(FILL_DELAY, withTiming(1, FILL)) : withTiming(0, FILL);
    twist.value = withDelay(
      locked ? TWIST_DELAY : 0,
      withSequence(withTiming(locked ? 90 : -90, TWIST), withTiming(0, TWIST)),
    );
  }, [animate, closing, fill, locked, run, twist]);

  const shackleStyle = useAnimatedStyle(() => {
    const close = closing.value === 1;
    const steps = close ? CLOSE_STEPS : OPEN_STEPS;
    const y = interpolate(run.value, steps, close ? CLOSE_Y : OPEN_Y);
    const rotate = interpolate(run.value, steps, close ? CLOSE_ROTATE : OPEN_ROTATE);
    return {
      transform: [{ translateY: y * UNIT }, { rotate: `${rotate}deg` }],
    };
  });
  const bodyStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: closing.value === 1 ? interpolate(run.value, KNOCK_STEPS, KNOCK_Y) * UNIT : 0,
      },
    ],
  }));
  const solidStyle = useAnimatedStyle(() => ({ opacity: fill.value }));
  const inkKeyStyle = useAnimatedStyle(() => ({
    opacity: 1 - fill.value,
    transform: [{ rotate: `${twist.value}deg` }],
  }));
  const cutKeyStyle = useAnimatedStyle(() => ({
    opacity: fill.value,
    transform: [{ rotate: `${twist.value}deg` }],
  }));

  return (
    <Animated.View style={press.style} className="self-start">
      <Pressable
        {...props}
        ref={ref}
        disabled={disabled}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? text.lock}
        accessibilityState={{
          ...accessibilityState,
          selected: locked,
          disabled,
        }}
        onPressIn={(event) => {
          press.onPressIn();
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          press.onPressOut();
          onPressOut?.(event);
        }}
        onPress={() => {
          const next = !locked;
          if (lockedProp === undefined) setInternal(next);
          onLockedChange?.(next);
        }}
        className={`h-9 flex-row items-center gap-1.5 rounded-full border ${showLabel ? 'pr-3.5 pl-3' : 'w-9 justify-center'} ${
          locked ? 'border-primary/30 bg-primary/10' : 'border-border-strong'
        } ${disabled ? 'opacity-50' : ''} ${className}`}
      >
        <View style={styles.icon}>
          <Animated.View style={[styles.layer, styles.hinge, shackleStyle]}>
            <Glyph>
              <Path d={SHACKLE} stroke={ink} strokeWidth={2} strokeLinecap="round" fill="none" />
            </Glyph>
          </Animated.View>
          <Animated.View style={[styles.layer, bodyStyle]}>
            <Animated.View style={[styles.layer, solidStyle]}>
              <Glyph>
                <Rect x={4.5} y={11} width={15} height={10} rx={2} fill={ink} />
              </Glyph>
            </Animated.View>
            <Glyph>
              <Rect
                x={4.5}
                y={11}
                width={15}
                height={10}
                rx={2}
                stroke={ink}
                strokeWidth={2}
                fill="none"
              />
            </Glyph>
            <Animated.View style={[styles.layer, styles.key, inkKeyStyle]}>
              <Keyhole color={ink} />
            </Animated.View>
            <Animated.View style={[styles.layer, styles.key, cutKeyStyle]}>
              <Keyhole color={background} />
            </Animated.View>
          </Animated.View>
        </View>
        {showLabel ? (
          <View accessibilityElementsHidden importantForAccessibility="no">
            <RollText
              text={locked ? text.locked : text.unlocked}
              direction={locked ? 'down' : 'up'}
              reduce={!animate}
              className={`text-sm font-medium ${locked ? 'text-primary' : 'text-muted'}`}
            />
          </View>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

function Glyph({ children }: { children: ReactNode }) {
  return (
    <Svg width={ICON} height={ICON} viewBox="0 0 24 24">
      {children}
    </Svg>
  );
}

function Keyhole({ color }: { color: ColorValue | undefined }) {
  return (
    <Glyph>
      <Circle cx={12} cy={15.25} r={1.5} fill={color} />
      <Path d="M12 15.25v2.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Glyph>
  );
}

const styles = StyleSheet.create({
  icon: { width: ICON, height: ICON },
  layer: { position: 'absolute', top: 0, left: 0, width: ICON, height: ICON },
  hinge: { transformOrigin: [16 * UNIT, 11 * UNIT, 0] },
  key: { transformOrigin: [12 * UNIT, 15.25 * UNIT, 0] },
});
