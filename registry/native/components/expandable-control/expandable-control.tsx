import { type Ref, useCallback, useEffect, useState } from 'react';
import {
  type GestureResponderEvent,
  Pressable,
  type PressableProps,
  StyleSheet,
  Text,
  View,
  type ViewInstance,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  ReduceMotion,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useResolveClassNames } from 'uniwind';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { DrawnPath, type PathSegment } from '../../primitives/drawn-path';
import { type IconSource, renderIcon } from '../../primitives/render-icon';
import { SPRING_PRESS } from '../../styles/motion';

const CONTINUITY = {
  stiffness: 320,
  damping: 22,
  mass: 0.8,
  reduceMotion: ReduceMotion.System,
};
const PRESS_SCALE = 0.96;

const BUTTON_HEIGHT = 44;
const BUTTON_PAD = 4;
const MIN_WIDTH = 30;
const ICON_SLOT = 36;
const LABEL_END = 12;
const SLIDE = 8;
const CHIP_HEIGHT = 40;
const ACTION_WIDTH = 32;
const CHIP_PAD = 12;
const CHIP_PAD_OPEN = 4;
const CLOSE: PathSegment[] = [
  [18, 6, 6, 18],
  [6, 6, 18, 18],
];

type ExpandableState = {
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
};

function useExpandableState({
  expanded,
  defaultExpanded = false,
  onExpandedChange,
}: ExpandableState) {
  const [internal, setInternal] = useState(defaultExpanded);
  const controlled = expanded !== undefined;
  const current = expanded ?? internal;
  const setExpanded = useCallback(
    (next: boolean) => {
      if (!controlled) setInternal(next);
      onExpandedChange?.(next);
    },
    [controlled, onExpandedChange],
  );
  return [current, setExpanded] as const;
}

function useProgress(open: boolean, reduce: boolean) {
  const progress = useSharedValue(open ? 1 : 0);
  useEffect(() => {
    const target = open ? 1 : 0;
    progress.value = reduce ? target : withSpring(target, CONTINUITY);
  }, [open, progress, reduce]);
  return progress;
}

function useRevealStyle(progress: SharedValue<number>, turn = 0) {
  return useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: interpolate(p, [0.3, 0.9], [0, 1], Extrapolation.CLAMP),
      transform: [
        {
          translateX: interpolate(p, [0, 1], [-SLIDE, 0], Extrapolation.CLAMP),
        },
        { rotate: `${turn * (1 - Math.min(1, Math.max(0, p)))}deg` },
      ],
    };
  });
}

function useSurfaceStyle(progress: SharedValue<number>) {
  const { backgroundColor: tint } = useResolveClassNames('bg-foreground/5');
  const rest = useResolveClassNames('border-border');
  const strong = useResolveClassNames('border-border-strong');
  const from = String(rest.borderColor ?? rest.borderTopColor ?? 'transparent');
  const to = String(strong.borderColor ?? strong.borderTopColor ?? 'transparent');
  const fill = String(tint ?? 'transparent');
  return useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, progress.value));
    return {
      backgroundColor: interpolateColor(p, [0, 1], ['transparent', fill]),
      borderColor: interpolateColor(p, [0, 1], [from, to]),
    };
  });
}

function usePress(enabled: boolean) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  return {
    style,
    onPressIn: () => {
      if (enabled) scale.value = withSpring(PRESS_SCALE, SPRING_PRESS);
    },
    onPressOut: () => {
      if (enabled) scale.value = withSpring(1, SPRING_PRESS);
    },
  };
}

export type ExpandableButtonProps = Omit<PressableProps, 'children' | 'style'> &
  ExpandableState & {
    icon: IconSource;
    label: string;
    disableAnimation?: boolean;
    className?: string;
    labelClassName?: string;
    ref?: Ref<ViewInstance>;
  };

export function ExpandableButton({
  icon,
  label,
  expanded,
  defaultExpanded,
  onExpandedChange,
  onPress,
  onPressIn,
  onPressOut,
  disabled,
  disableAnimation = false,
  className = '',
  labelClassName = '',
  accessibilityLabel,
  ref,
  ...props
}: ExpandableButtonProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const [open, setOpen] = useExpandableState({
    expanded,
    defaultExpanded,
    onExpandedChange,
  });
  const { color: foreground } = useResolveClassNames('text-foreground');
  const [labelWidth, setLabelWidth] = useState(0);
  const press = usePress(!reduce && !disabled);
  const progress = useProgress(open, reduce);
  const revealStyle = useRevealStyle(progress);
  const surfaceStyle = useSurfaceStyle(progress);

  const pillStyle = useAnimatedStyle(() => ({
    width: Math.max(MIN_WIDTH, BUTTON_HEIGHT + labelWidth * progress.value),
  }));
  const iconStyle = useAnimatedStyle(() => {
    const width = Math.max(MIN_WIDTH, BUTTON_HEIGHT + labelWidth * progress.value);
    return {
      transform: [{ translateX: Math.min(0, width - BUTTON_HEIGHT) / 2 }],
    };
  });

  const labelClasses = `text-sm font-medium text-foreground ${labelClassName}`;

  return (
    <Animated.View style={[styles.hug, press.style]}>
      <Pressable
        {...props}
        ref={ref}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        aria-expanded={open}
        aria-disabled={disabled ?? false}
        disabled={disabled}
        onPress={(event: GestureResponderEvent) => {
          onPress?.(event);
          if (!event.defaultPrevented) setOpen(!open);
        }}
        onPressIn={(event) => {
          press.onPressIn();
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          press.onPressOut();
          onPressOut?.(event);
        }}
      >
        <Animated.View
          className={`flex-row items-center overflow-hidden rounded-full border border-border ${disabled ? 'opacity-50' : ''} ${className}`}
          style={[styles.button, pillStyle, surfaceStyle]}
        >
          <Animated.View style={[styles.iconSlot, iconStyle]}>
            {renderIcon(icon, { size: 16, color: foreground as string })}
          </Animated.View>
          <Animated.View style={[styles.label, revealStyle]}>
            <Text numberOfLines={1} className={labelClasses}>
              {label}
            </Text>
          </Animated.View>
        </Animated.View>
      </Pressable>

      <View pointerEvents="none" style={styles.measure}>
        <Text
          numberOfLines={1}
          className={labelClasses}
          onLayout={({ nativeEvent }) =>
            setLabelWidth(Math.ceil(nativeEvent.layout.width) + LABEL_END)
          }
        >
          {label}
        </Text>
      </View>
    </Animated.View>
  );
}

export type ExpandableChipProps = ExpandableState & {
  label: string;
  actionIcon?: IconSource;
  actionLabel: string;
  onAction?: () => void;
  collapseOnAction?: boolean;
  disabled?: boolean;
  disableAnimation?: boolean;
  className?: string;
  labelClassName?: string;
};

export function ExpandableChip({
  label,
  actionIcon,
  actionLabel,
  onAction,
  collapseOnAction = true,
  expanded,
  defaultExpanded,
  onExpandedChange,
  disabled = false,
  disableAnimation = false,
  className = '',
  labelClassName = '',
}: ExpandableChipProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const [open, setOpen] = useExpandableState({
    expanded,
    defaultExpanded,
    onExpandedChange,
  });
  const { color: muted } = useResolveClassNames('text-muted');
  const drawn = useSharedValue(1);
  const press = usePress(!reduce && !disabled);
  const progress = useProgress(open, reduce);
  const revealStyle = useRevealStyle(progress, -90);
  const surfaceStyle = useSurfaceStyle(progress);

  const slotStyle = useAnimatedStyle(() => ({
    width: Math.max(0, ACTION_WIDTH * progress.value),
  }));
  const labelStyle = useAnimatedStyle(() => {
    const p = progress.value;
    const grow = ACTION_WIDTH - (CHIP_PAD - CHIP_PAD_OPEN);
    return {
      paddingRight: p >= 0 ? CHIP_PAD - (CHIP_PAD - CHIP_PAD_OPEN) * p : CHIP_PAD + grow * p,
    };
  });

  return (
    <Animated.View
      className={`flex-row items-center overflow-hidden rounded-full border border-border ${disabled ? 'opacity-50' : ''} ${className}`}
      style={[styles.chip, styles.hug, press.style, surfaceStyle]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        aria-expanded={open}
        aria-disabled={disabled}
        disabled={disabled}
        onPress={() => setOpen(!open)}
        onPressIn={press.onPressIn}
        onPressOut={press.onPressOut}
      >
        <Animated.View style={[styles.chipLabel, labelStyle]}>
          <Text
            numberOfLines={1}
            className={`text-sm font-medium text-foreground ${labelClassName}`}
          >
            {label}
          </Text>
        </Animated.View>
      </Pressable>
      <Animated.View
        style={[styles.actionSlot, slotStyle]}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
      >
        <Animated.View style={revealStyle}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            disabled={disabled || !open}
            hitSlop={6}
            onPress={() => {
              onAction?.();
              if (collapseOnAction) setOpen(false);
            }}
            className="h-10 w-8 items-center justify-center rounded-full active:opacity-60"
          >
            {actionIcon != null ? (
              renderIcon(actionIcon, { size: 14, color: muted as string })
            ) : (
              <DrawnPath
                segments={CLOSE}
                size={14}
                strokeWidth={2}
                color={muted}
                progress={drawn}
              />
            )}
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hug: { alignSelf: 'flex-start' },
  button: { height: BUTTON_HEIGHT, padding: BUTTON_PAD - 1 },
  iconSlot: {
    width: ICON_SLOT,
    height: ICON_SLOT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { paddingRight: LABEL_END, flexShrink: 0 },
  measure: { position: 'absolute', opacity: 0, left: 0, top: 0 },
  chip: { height: CHIP_HEIGHT },
  chipLabel: {
    height: CHIP_HEIGHT - 2,
    justifyContent: 'center',
    paddingLeft: CHIP_PAD,
  },
  actionSlot: { height: CHIP_HEIGHT - 2, overflow: 'hidden' },
});
