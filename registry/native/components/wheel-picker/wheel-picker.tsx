import { type Ref, useCallback, useEffect, useMemo, useState } from 'react';
import {
  type AccessibilityActionEvent,
  StyleSheet,
  Text,
  View,
  type ViewInstance,
  type ViewProps,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  Easing,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { EASE_OUT } from '../../styles/motion';

export type WheelPickerOption = string | { label: string; value: string };

export type WheelPickerProps = Omit<ViewProps, 'children'> & {
  options: WheelPickerOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onValueCommit?: (value: string) => void;
  visibleCount?: number;
  itemHeight?: number;
  align?: 'left' | 'center' | 'right';
  highlight?: boolean;
  disabled?: boolean;
  disableAnimation?: boolean;
  className?: string;
  ref?: Ref<ViewInstance>;
};

const DEG = Math.PI / 180;
const DECAY_TIME = 0.5;
const MAX_VELOCITY = 140;
const MIN_FLING = 1.5;
const DECAY = Easing.out(Easing.exp);
const DECAY_SLOPE = 10 * Math.LN2;
const RUBBER = 0.55;
const SNAP_MS = 220;
const STEP_MS = 300;
const BOUNCE_MS = 420;
const OVERSCAN = 3;
const HORIZON_GAP = 0.35;

const clamp = (value: number, lo: number, hi: number) => {
  'worklet';
  return Math.min(hi, Math.max(lo, value));
};

export function wheelOptionValue(option: WheelPickerOption) {
  return typeof option === 'string' ? option : option.value;
}

export function wheelOptionLabel(option: WheelPickerOption) {
  return typeof option === 'string' ? option : option.label;
}

function rubberBand(over: number, span: number) {
  'worklet';
  return (1 - 1 / ((over * RUBBER) / span + 1)) * span;
}

export function WheelPicker({
  options,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  visibleCount = 7,
  itemHeight = 36,
  align = 'center',
  highlight = true,
  disabled = false,
  disableAnimation = false,
  className = '',
  style,
  accessibilityLabel,
  ref,
  ...props
}: WheelPickerProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const last = Math.max(0, options.length - 1);
  const controlled = value !== undefined;

  const indexOf = useCallback(
    (target: string | undefined) => {
      const index = options.findIndex((option) => wheelOptionValue(option) === target);
      return Math.max(index, 0);
    },
    [options],
  );

  const [internal, setInternal] = useState(() => defaultValue ?? value);
  const selected = indexOf(controlled ? value : internal);
  const [center, setCenter] = useState(selected);

  const { angle, radius, height, cutoff, span } = useMemo(() => {
    const side = Math.max(1, Math.floor(visibleCount / 2));
    const edge = side + 1;
    const step = 90 / edge;
    const r = itemHeight / (step * DEG);
    const tall = Math.round(2 * r * Math.sin(side * step * DEG) + itemHeight);
    return {
      angle: step,
      radius: r,
      cutoff: edge,
      height: tall,
      span: tall / itemHeight,
    };
  }, [visibleCount, itemHeight]);

  const scroll = useSharedValue(selected);
  const reported = useSharedValue(selected);
  const busy = useSharedValue(false);
  const start = useSharedValue(0);
  const touchY = useSharedValue(0);
  const spinning = useSharedValue(false);
  const max = useSharedValue(last);

  useEffect(() => {
    max.value = last;
    if (scroll.value > last && !busy.value) {
      scroll.value = last;
      reported.value = last;
    }
  }, [busy, last, max, reported, scroll]);

  const report = useCallback(
    (index: number) => {
      setCenter(index);
      const option = options[clamp(index, 0, last)];
      if (option === undefined) return;
      const next = wheelOptionValue(option);
      if (!controlled) setInternal(next);
      onValueChange?.(next);
    },
    [controlled, last, onValueChange, options],
  );

  const commit = useCallback(
    (index: number) => {
      const option = options[clamp(index, 0, last)];
      if (option !== undefined) onValueCommit?.(wheelOptionValue(option));
    },
    [last, onValueCommit, options],
  );

  useEffect(() => {
    if (busy.value || selected === reported.value) return;
    reported.value = selected;
    setCenter(selected);
    cancelAnimation(scroll);
    scroll.value = reduce
      ? selected
      : withTiming(selected, { duration: STEP_MS, easing: EASE_OUT });
  }, [busy, reduce, reported, scroll, selected]);

  useAnimatedReaction(
    () => clamp(Math.round(scroll.value), 0, max.value),
    (row, previous) => {
      if (previous === null || row === reported.value) return;
      reported.value = row;
      scheduleOnRN(report, row);
    },
  );

  const settle = (to: number, velocity: number, duration: number) => {
    'worklet';
    const distance = to - scroll.value;
    const done = (finished?: boolean) => {
      'worklet';
      if (!finished) return;
      busy.value = false;
      scheduleOnRN(commit, to);
    };
    if (reduce || Math.abs(distance) < 0.001) {
      scroll.value = to;
      done(true);
      return;
    }
    const decaying = Math.abs(velocity) >= MIN_FLING && Math.sign(velocity) === Math.sign(distance);
    scroll.value = decaying
      ? withTiming(
          to,
          {
            duration: clamp(
              ((DECAY_SLOPE * Math.abs(distance)) / Math.abs(velocity)) * 1000,
              SNAP_MS,
              3000,
            ),
            easing: DECAY,
          },
          done,
        )
      : withTiming(to, { duration, easing: EASE_OUT }, done);
  };

  const pan = Gesture.Pan()
    .enabled(!disabled && options.length > 1)
    .activeOffsetY([-4, 4])
    .failOffsetX([-16, 16])
    .onBegin((event) => {
      spinning.value = busy.value;
      touchY.value = event.y;
      cancelAnimation(scroll);
      busy.value = true;
      start.value = scroll.value;
    })
    .onUpdate((event) => {
      const next = start.value - event.translationY / itemHeight;
      if (next < 0) scroll.value = -rubberBand(-next, span);
      else if (next > max.value) scroll.value = max.value + rubberBand(next - max.value, span);
      else scroll.value = next;
    })
    .onEnd((event) => {
      const from = scroll.value;
      if (from < 0 || from > max.value) {
        settle(clamp(Math.round(from), 0, max.value), 0, BOUNCE_MS);
        return;
      }
      const velocity = clamp(-event.velocityY / itemHeight, -MAX_VELOCITY, MAX_VELOCITY);
      const target = clamp(Math.round(from + velocity * DECAY_TIME), 0, max.value);
      settle(target, velocity, SNAP_MS);
    })
    .onFinalize((_, success) => {
      if (success || !busy.value) return;
      const here = Math.round(scroll.value);
      let rows = 0;
      if (!spinning.value) {
        const turn = Math.asin(clamp((touchY.value - height / 2) / radius, -1, 1));
        rows = Math.round(turn / (angle * DEG));
      }
      settle(clamp(here + rows, 0, max.value), 0, rows ? STEP_MS : SNAP_MS);
    });

  const gesture = pan;

  const adjust = (event: AccessibilityActionEvent) => {
    if (disabled) return;
    const delta = event.nativeEvent.actionName === 'increment' ? 1 : -1;
    const to = clamp(selected + delta, 0, last);
    if (to === selected) return;
    reported.value = to;
    cancelAnimation(scroll);
    scroll.value = reduce ? to : withTiming(to, { duration: STEP_MS, easing: EASE_OUT });
    report(to);
    commit(to);
  };

  const bandTop = (height - itemHeight) / 2;
  const renderRows = (tone: 'muted' | 'crisp', reach: number) => {
    const rows = [];
    const from = Math.max(0, center - reach);
    const to = Math.min(last, center + reach);
    for (let index = from; index <= to; index++) {
      const option = options[index];
      if (option === undefined) continue;
      rows.push(
        <WheelRow
          key={`${index}:${wheelOptionValue(option)}`}
          index={index}
          label={wheelOptionLabel(option)}
          scroll={scroll}
          angle={angle}
          radius={radius}
          cutoff={cutoff}
          top={bandTop}
          itemHeight={itemHeight}
          align={align}
          tone={tone}
        />,
      );
    }
    return rows;
  };

  const current = options[selected];

  return (
    <GestureDetector gesture={gesture}>
      <View
        {...props}
        ref={ref}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{
          text: current === undefined ? undefined : wheelOptionLabel(current),
        }}
        accessibilityState={{ disabled }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={adjust}
        className={`overflow-hidden ${disabled ? 'opacity-50' : ''} ${className}`}
        style={[{ height }, style]}
      >
        {highlight ? (
          <View
            style={[styles.band, { top: bandTop, height: itemHeight }]}
            className="rounded-xl bg-foreground/5"
          />
        ) : null}
        {renderRows('muted', cutoff + OVERSCAN)}
        <View style={[styles.band, styles.clip, { top: bandTop, height: itemHeight }]}>
          <View style={[styles.band, { top: -bandTop, height }]}>
            {renderRows('crisp', 1 + OVERSCAN)}
          </View>
        </View>
      </View>
    </GestureDetector>
  );
}

function WheelRow({
  index,
  label,
  scroll,
  angle,
  radius,
  cutoff,
  top,
  itemHeight,
  align,
  tone,
}: {
  index: number;
  label: string;
  scroll: SharedValue<number>;
  angle: number;
  radius: number;
  cutoff: number;
  top: number;
  itemHeight: number;
  align: 'left' | 'center' | 'right';
  tone: 'muted' | 'crisp';
}) {
  const rowStyle = useAnimatedStyle(() => {
    const offset = index - scroll.value;
    const distance = Math.abs(offset);
    const horizon = cutoff - HORIZON_GAP;
    if (distance >= horizon) return { opacity: 0, transform: [] };
    const fade = clamp((horizon - distance) / (1 - HORIZON_GAP), 0, 1);
    const turn = offset * angle * DEG;
    const eye = radius * 3;
    const depth = radius * (1 - Math.cos(turn));
    return {
      opacity: tone === 'crisp' ? 1 : (1 - Math.min(1, distance / cutoff) * 0.45) * fade,
      transform: [
        { perspective: eye },
        { translateY: radius * Math.sin(turn) },
        { rotateX: `${-offset * angle}deg` },
        { scale: eye / (eye + depth) },
      ],
    };
  });

  return (
    <Animated.View pointerEvents="none" style={[styles.row, { top, height: itemHeight }, rowStyle]}>
      <Text
        numberOfLines={1}
        className={`px-4 text-xl ${tone === 'crisp' ? 'text-foreground' : 'text-muted'} ${align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'}`}
      >
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  band: {
    position: 'absolute',
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
  clip: {
    overflow: 'hidden',
  },
  row: {
    position: 'absolute',
    left: 0,
    right: 0,
    justifyContent: 'center',
  },
});
