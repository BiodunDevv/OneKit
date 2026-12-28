import { type Ref, useEffect, useState } from 'react';
import {
  I18nManager,
  Platform,
  Pressable,
  type PressableProps,
  StyleSheet,
  Text,
  type ViewInstance,
} from 'react-native';
import Animated, {
  cancelAnimation,
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useResolveClassNames } from 'uniwind';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { palette } from '../../styles/colors';

const THUMB_SPRING = {
  stiffness: 800,
  damping: 80,
  mass: 4,
  reduceMotion: ReduceMotion.System,
} as const;
const TRACK_FADE = { duration: 200, reduceMotion: ReduceMotion.System };

export type SwitchSize = 'sm' | 'md';

const SIZES = {
  sm: { width: 40, height: 24, padding: 3, thumb: 18, stretch: 3 },
  md: { width: 48, height: 28, padding: 4, thumb: 20, stretch: 4 },
} as const;

function hitSlopFor(height: number) {
  const pad = (48 - height) / 2;
  return { top: pad, bottom: pad, left: 0, right: 0 };
}

export type SwitchProps = Omit<PressableProps, 'children' | 'style' | 'onPress' | 'disabled'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  size?: SwitchSize;
  disableAnimation?: boolean;
  className?: string;
  ref?: Ref<ViewInstance>;
};

export function Switch({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  label,
  size = 'md',
  disableAnimation = false,
  className = '',
  accessibilityLabel,
  accessibilityState,
  hitSlop,
  onPressIn,
  onPressOut,
  ref,
  ...props
}: SwitchProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const checked = checkedProp ?? uncontrolled;
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const direction = I18nManager.isRTL ? -1 : 1;
  const dims = SIZES[size];
  const thumbSize = dims.thumb;
  const maxStretch = dims.stretch;
  const travel = dims.width - dims.padding * 2 - dims.thumb;

  const { backgroundColor: onColor } = useResolveClassNames('bg-primary');
  const { backgroundColor: offColor } = useResolveClassNames('bg-muted/60');

  const position = useSharedValue(checked ? 1 : 0);
  const track = useSharedValue(checked ? 1 : 0);
  const press = useSharedValue(0);
  const shake = useSharedValue(0);

  useEffect(() => {
    const target = checked ? 1 : 0;
    position.value = animate ? withSpring(target, THUMB_SPRING) : target;
    track.value = animate ? withTiming(target, TRACK_FADE) : target;
  }, [animate, checked, position, track]);

  useEffect(() => {
    if (!animate || disabled) {
      cancelAnimation(press);
      press.value = 0;
    }
  }, [animate, disabled, press]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      track.value,
      [0, 1],
      [String(offColor ?? 'gray'), String(onColor ?? 'blue')],
    ),
  }));

  const thumbStyle = useAnimatedStyle(() => {
    const stretch = maxStretch * press.value;
    const lead = checked ? -stretch : 0;
    return {
      width: thumbSize + stretch,
      transform: [
        {
          translateX: direction * (position.value * travel + lead) + shake.value,
        },
        { scale: 1 - 0.1 * press.value },
      ],
    };
  });

  function toggle() {
    const next = !checked;
    if (checkedProp === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
  }

  return (
    <Pressable
      {...props}
      ref={ref}
      accessible
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ ...accessibilityState, checked, disabled }}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={Platform.OS === 'web' && disabled}
      hitSlop={hitSlop ?? hitSlopFor(dims.height)}
      className={`self-start flex-row items-center gap-3 ${disabled ? 'opacity-60' : ''} ${className}`}
      onPress={() => {
        if (!disabled) toggle();
      }}
      onPressIn={(event) => {
        if (disabled) {
          if (animate) {
            shake.value = withDelay(
              200,
              withSequence(
                withTiming(-2, { duration: 150 }),
                withTiming(2, { duration: 150 }),
                withTiming(-1, { duration: 150 }),
                withTiming(0, { duration: 150 }),
              ),
            );
          }
        } else if (animate) {
          press.value = withSpring(1, THUMB_SPRING);
        }
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        if (animate) press.value = withSpring(0, THUMB_SPRING);
        onPressOut?.(event);
      }}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width: dims.width,
            height: dims.height,
            borderRadius: dims.height / 2,
          },
          trackStyle,
        ]}
      >
        <Animated.View
          className="bg-background"
          style={[
            styles.thumb,
            {
              start: dims.padding,
              height: dims.thumb,
              borderRadius: dims.thumb / 2,
            },
            thumbStyle,
          ]}
        />
      </Animated.View>
      {label ? <Text className="shrink text-sm text-foreground">{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { flexShrink: 0, justifyContent: 'center' },
  thumb: {
    position: 'absolute',
    boxShadow: `0 2px 4px ${palette.shade18}`,
  },
});
