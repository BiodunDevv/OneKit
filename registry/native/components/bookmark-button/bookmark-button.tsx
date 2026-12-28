import { type Ref, useEffect, useState } from 'react';
import { Pressable, type PressableProps, StyleSheet, View, type ViewInstance } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useResolveClassNames } from 'uniwind';
import { usePressScale } from '../../hooks/use-press-scale';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { DrawnPath, type PathSegment } from '../../primitives/drawn-path';
import { RollText } from '../../primitives/roll-text';
import { EASE_IN, EASE_OUT, motion } from '../../styles/motion';

const RIBBON = 'M7 3.5h10a1.5 1.5 0 0 1 1.5 1.5v15.5L12 16.5l-6.5 4V5A1.5 1.5 0 0 1 7 3.5z';
const CHECK: PathSegment[] = [
  [9, 9.75, 11.1, 11.85],
  [11.1, 11.85, 15, 8],
];
const ICON = 18;
const DROP = { stiffness: 520, damping: 26, mass: 0.7 };
const LIFT = { duration: 200, easing: EASE_IN };
const DRAW = { duration: 220, easing: EASE_OUT };
const UNDRAW = { duration: 100, easing: EASE_OUT };
const HIT_SLOP = { top: 6, bottom: 6, left: 6, right: 6 };

export type BookmarkButtonLabels = {
  save: string;
  saved: string;
  saveName: string;
};

export const bookmarkButtonLabels: BookmarkButtonLabels = {
  save: 'Save',
  saved: 'Saved',
  saveName: 'Save {name}',
};

export type BookmarkButtonProps = Omit<
  PressableProps,
  'children' | 'style' | 'onPress' | 'disabled'
> & {
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  showLabel?: boolean;
  name?: string;
  disabled?: boolean;
  disableAnimation?: boolean;
  labels?: Partial<BookmarkButtonLabels>;
  className?: string;
  ref?: Ref<ViewInstance>;
};

export function BookmarkButton({
  saved: savedProp,
  defaultSaved = false,
  onSavedChange,
  showLabel = true,
  name,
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
}: BookmarkButtonProps) {
  const text = { ...bookmarkButtonLabels, ...labels };
  const [internal, setInternal] = useState(defaultSaved);
  const saved = savedProp ?? internal;
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const press = usePressScale(animate && !disabled);

  const { color: primary } = useResolveClassNames('text-primary');
  const { color: muted } = useResolveClassNames('text-muted');
  const { color: background } = useResolveClassNames('text-background');

  const lift = useSharedValue(saved ? 0 : 1);
  const draw = useSharedValue(saved ? 1 : 0);

  useEffect(() => {
    if (!animate) {
      lift.value = saved ? 0 : 1;
      draw.value = saved ? 1 : 0;
      return;
    }
    lift.value = saved
      ? withSpring(0, { ...DROP, reduceMotion: motion.press.reduceMotion })
      : withTiming(1, LIFT);
    draw.value = saved ? withDelay(160, withTiming(1, DRAW)) : withTiming(0, UNDRAW);
  }, [animate, draw, lift, saved]);

  const ribbonStyle = useAnimatedStyle(() =>
    animate
      ? { opacity: 1, transform: [{ translateY: -ICON * lift.value }] }
      : { opacity: 1 - lift.value, transform: [{ translateY: 0 }] },
  );

  return (
    <Animated.View style={press.style} className="self-start">
      <Pressable
        {...props}
        ref={ref}
        disabled={disabled}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={
          accessibilityLabel ?? (name ? text.saveName.replace('{name}', name) : text.save)
        }
        accessibilityState={{
          ...accessibilityState,
          selected: saved,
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
          const next = !saved;
          if (savedProp === undefined) setInternal(next);
          onSavedChange?.(next);
        }}
        className={`h-9 flex-row items-center gap-1.5 rounded-full border ${showLabel ? 'pr-3.5 pl-3' : 'w-9 justify-center'} ${
          saved ? 'border-primary/30 bg-primary/10' : 'border-border-strong'
        } ${disabled ? 'opacity-50' : ''} ${className}`}
      >
        <View style={styles.icon}>
          <Svg width={ICON} height={ICON} viewBox="0 0 24 24" fill="none">
            <Path
              d={RIBBON}
              stroke={saved ? primary : muted}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </Svg>
          <Animated.View style={[StyleSheet.absoluteFill, ribbonStyle]}>
            <Svg width={ICON} height={ICON} viewBox="0 0 24 24">
              <Path
                d={RIBBON}
                fill={primary}
                stroke={primary}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </Svg>
            <View style={StyleSheet.absoluteFill}>
              <DrawnPath
                segments={CHECK}
                size={ICON}
                strokeWidth={2}
                color={background}
                progress={draw}
              />
            </View>
          </Animated.View>
        </View>
        {showLabel ? (
          <RollText
            text={saved ? text.saved : text.save}
            direction={saved ? 'up' : 'down'}
            reduce={!animate}
            className={`text-sm font-medium ${saved ? 'text-primary' : 'text-muted'}`}
          />
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  icon: { width: ICON, height: ICON, overflow: 'hidden' },
});
