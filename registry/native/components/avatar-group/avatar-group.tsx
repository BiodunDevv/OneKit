import { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { usePressScale } from '../../hooks/use-press-scale';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { EASE_OUT, SPRING_LAYOUT } from '../../styles/motion';
import { BottomSheet, BottomSheetHeader, BottomSheetScrollView } from '../bottom-sheet';

export type AvatarGroupMember = {
  id: string;
  name: string;
  src?: string;
};

export type AvatarSize = 'sm' | 'md' | 'lg';

const SIZES: Record<AvatarSize, { px: number; text: string }> = {
  sm: { px: 28, text: 'text-[11px]' },
  md: { px: 36, text: 'text-xs' },
  lg: { px: 44, text: 'text-sm' },
};

export type AvatarGroupLabels = {
  label: string;
  showMore: string;
  sheetTitle: string;
};

export const avatarGroupLabels: AvatarGroupLabels = {
  label: 'Members',
  showMore: 'Show {count} more members',
  sheetTitle: '{count} members',
};

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0] ?? '?';
  const last = parts[parts.length - 1] ?? '';
  return (parts.length > 1 ? first.charAt(0) + last.charAt(0) : first.slice(0, 2)).toUpperCase();
}

export type AvatarProps = Omit<ViewProps, 'children'> & {
  name: string;
  src?: string;
  size?: AvatarSize;
  className?: string;
};

export function Avatar({ name, src, size = 'md', className = '', style, ...props }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src && failedSrc !== src;
  const { px, text } = SIZES[size];
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={name}
      {...props}
      className={`items-center justify-center overflow-hidden rounded-full border-2 border-background bg-surface ${className}`}
      style={[{ width: px, height: px }, style]}
    >
      {showImage ? (
        <Image
          source={{ uri: src }}
          onError={() => setFailedSrc(src)}
          accessibilityIgnoresInvertColors
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <Text
          className={`font-medium text-muted ${text}`}
          maxFontSizeMultiplier={1.2}
          importantForAccessibility="no"
        >
          {initials(name)}
        </Text>
      )}
    </View>
  );
}

export type AvatarGroupProps = Omit<ViewProps, 'children'> & {
  members: AvatarGroupMember[];
  max?: number;
  size?: AvatarSize;
  onScrub?: (member: AvatarGroupMember | null) => void;
  onMemberPress?: (member: AvatarGroupMember) => void;
  onOverflowPress?: () => void;
  topInset?: number;
  bottomInset?: number;
  labels?: Partial<AvatarGroupLabels>;
  disableAnimation?: boolean;
  className?: string;
};

const HOLD_DELAY = 160;
const TAP_NAME_MS = 1400;
const LIFT = 3;
const LIFT_SCALE = 1.06;
const FADE = { duration: 160, easing: EASE_OUT };
const hitSlopFor = (px: number) => {
  const pad = Math.max(0, (44 - px) / 2);
  return { top: pad, bottom: pad, left: pad, right: pad };
};

export function AvatarGroup({
  members,
  max = 4,
  size = 'md',
  onScrub,
  onMemberPress,
  onOverflowPress,
  topInset = 0,
  bottomInset = 0,
  labels,
  disableAnimation = false,
  className = '',
  ...props
}: AvatarGroupProps) {
  const text = { ...avatarGroupLabels, ...labels };
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const [sheetOpen, setSheetOpen] = useState(false);

  const limit = Math.max(1, max);
  const overflow = Math.max(0, members.length - limit);
  const visible = members.slice(0, limit);
  const { px, text: textSize } = SIZES[size];
  const overlap = Math.round(px / 3);
  const step = px - overlap;
  const push = Math.round(overlap * 0.75);

  const active = useSharedValue(-1);
  const count = useSharedValue(visible.length);
  useEffect(() => {
    count.value = visible.length;
  }, [count, visible.length]);
  const [named, setNamed] = useState(-1);
  const bubble = useSharedValue(0);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const report = useCallback(
    (index: number) => {
      if (index >= 0) setNamed(index);
      onScrub?.(index >= 0 ? (visible[index] ?? null) : null);
    },
    [onScrub, visible],
  );
  useEffect(
    () => () => {
      if (tapTimer.current) clearTimeout(tapTimer.current);
    },
    [],
  );

  useAnimatedReaction(
    () => active.value,
    (next, previous) => {
      if (next === previous) return;
      bubble.value = withTiming(next >= 0 ? 1 : 0, FADE);
      scheduleOnRN(report, next);
    },
  );

  const indexAt = (x: number) => {
    'worklet';
    if (count.value === 0) return -1;
    return Math.max(0, Math.min(count.value - 1, Math.floor(x / step)));
  };

  const clearTapTimer = () => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
    tapTimer.current = null;
  };
  const hideLater = () => {
    clearTapTimer();
    tapTimer.current = setTimeout(() => {
      active.value = -1;
    }, TAP_NAME_MS);
  };

  const scrub = Gesture.Pan()
    .activateAfterLongPress(HOLD_DELAY)
    .onStart((event) => {
      scheduleOnRN(clearTapTimer);
      active.value = indexAt(event.x);
    })
    .onUpdate((event) => {
      active.value = indexAt(event.x);
    })
    .onFinalize(() => {
      if (active.value >= 0) active.value = -1;
    });

  const tap = Gesture.Tap()
    .maxDistance(8)
    .onEnd((event) => {
      active.value = indexAt(event.x);
      scheduleOnRN(hideLater);
    });

  const gesture = Gesture.Race(scrub, tap);

  const bubbleStyle = useAnimatedStyle(() => ({
    opacity: bubble.value,
    transform: [
      { translateY: reduce ? 0 : (1 - bubble.value) * 4 },
      { scale: reduce ? 1 : 0.96 + bubble.value * 0.04 },
    ],
  }));

  const [bubbleWidth, setBubbleWidth] = useState(0);
  const namedMember = named >= 0 ? visible[named] : undefined;
  const bubbleLeft = Math.max(0, named * step + px / 2 - bubbleWidth / 2);

  const openOverflow = () => {
    if (onOverflowPress) onOverflowPress();
    else setSheetOpen(true);
  };

  return (
    <View
      accessibilityLabel={text.label}
      {...props}
      className={`flex-row items-center self-start ${className}`}
    >
      <GestureDetector gesture={gesture}>
        <View className="flex-row items-center">
          {visible.map((member, index) => (
            <Slot
              key={member.id}
              index={index}
              active={active}
              push={push}
              reduce={reduce}
              overlap={index === 0 ? 0 : overlap}
            >
              <Avatar name={member.name} src={member.src} size={size} />
            </Slot>
          ))}
        </View>
      </GestureDetector>
      {overflow > 0 ? (
        <Slot index={visible.length} active={active} push={push} reduce={reduce} overlap={overlap}>
          <OverflowButton
            count={overflow}
            px={px}
            textSize={textSize}
            reduce={reduce}
            label={fill(text.showMore, { count: overflow })}
            onPress={openOverflow}
          />
        </Slot>
      ) : null}

      <Animated.View
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        onLayout={(event) => setBubbleWidth(event.nativeEvent.layout.width)}
        className="rounded-full border border-border-strong bg-background px-2.5 py-1"
        style={[styles.bubble, { left: bubbleLeft }, bubbleStyle]}
      >
        <Text
          numberOfLines={1}
          className="text-xs font-medium text-foreground"
          maxFontSizeMultiplier={1.4}
        >
          {namedMember?.name ?? ' '}
        </Text>
      </Animated.View>

      {onOverflowPress ? null : (
        <BottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          topInset={topInset}
          bottomInset={bottomInset}
          disableAnimation={disableAnimation}
          snapPoints={members.length > 7 ? ['55%', '100%'] : undefined}
        >
          <BottomSheetHeader title={fill(text.sheetTitle, { count: members.length })} />
          <BottomSheetScrollView>
            {members.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                onPress={
                  onMemberPress
                    ? () => {
                        setSheetOpen(false);
                        onMemberPress(member);
                      }
                    : undefined
                }
              />
            ))}
          </BottomSheetScrollView>
        </BottomSheet>
      )}
    </View>
  );
}

function Slot({
  index,
  active,
  push,
  overlap,
  reduce,
  children,
}: {
  index: number;
  active: SharedValue<number>;
  push: number;
  overlap: number;
  reduce: boolean;
  children: React.ReactNode;
}) {
  const style = useAnimatedStyle(() => {
    const lifted = active.value;
    const on = lifted === index;
    const x = reduce || lifted < 0 || on ? 0 : index < lifted ? -push : push;
    return {
      zIndex: on ? 100 : index,
      transform: [
        { translateX: withSpring(x, SPRING_LAYOUT) },
        { translateY: withSpring(on && !reduce ? -LIFT : 0, SPRING_LAYOUT) },
        { scale: withSpring(on && !reduce ? LIFT_SCALE : 1, SPRING_LAYOUT) },
      ],
    };
  });
  return <Animated.View style={[{ marginLeft: -overlap }, style]}>{children}</Animated.View>;
}

function OverflowButton({
  count,
  px,
  textSize,
  reduce,
  label,
  onPress,
}: {
  count: number;
  px: number;
  textSize: string;
  reduce: boolean;
  label: string;
  onPress: () => void;
}) {
  const press = usePressScale(!reduce, 0.92);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={hitSlopFor(px)}
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
    >
      <Animated.View
        className="items-center justify-center rounded-full border-2 border-background bg-surface"
        style={[{ width: px, height: px }, press.style]}
      >
        <Text
          className={`font-medium text-foreground ${textSize}`}
          style={styles.tabular}
          maxFontSizeMultiplier={1.2}
        >
          +{count}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

function MemberRow({ member, onPress }: { member: AvatarGroupMember; onPress?: () => void }) {
  const content = (
    <>
      <Avatar name={member.name} src={member.src} size="md" accessible={false} />
      <Text className="flex-1 text-sm text-foreground" numberOfLines={1}>
        {member.name}
      </Text>
    </>
  );
  if (!onPress) {
    return (
      <View
        accessible
        accessibilityLabel={member.name}
        className="min-h-12 flex-row items-center gap-3 px-5 py-1.5"
      >
        {content}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={member.name}
      onPress={onPress}
      className="min-h-12 flex-row items-center gap-3 px-5 py-1.5 active:bg-surface"
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    bottom: '100%',
    marginBottom: 8,
    zIndex: 200,
  },
  tabular: { fontVariant: ['tabular-nums'] },
});
