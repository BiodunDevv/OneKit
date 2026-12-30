import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useResolveClassNames } from 'uniwind';
import { usePresence } from '../../hooks/use-presence';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { ArrowGlyph, CrossGlyph } from '../../primitives/agent-icons';
import { Overlay } from '../../primitives/overlay';
import { EASE_OUT } from '../../styles/motion';

const SPRING_OPEN = {
  stiffness: 380,
  damping: 38,
  mass: 0.8,
  reduceMotion: ReduceMotion.System,
} as const;
const SPRING_MORPH = {
  stiffness: 420,
  damping: 36,
  mass: 0.7,
  reduceMotion: ReduceMotion.System,
} as const;
const CLOSE = {
  duration: 220,
  easing: Easing.bezier(0.32, 0, 0.67, 0),
  reduceMotion: ReduceMotion.System,
} as const;
const VIEW_IN = { duration: 240, easing: EASE_OUT } as const;
const VIEW_OUT = { duration: 150, easing: EASE_OUT } as const;
const DISMISS_DISTANCE = 110;
const DISMISS_VELOCITY = 900;
const EDGE = 12;

type ModalContextValue = {
  close: () => void;
  reduce: boolean;
};

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext(component: string) {
  const context = useContext(ModalContext);
  if (!context) throw new Error(`${component} must be used inside <MorphingModal>.`);
  return context;
}

export type MorphingModalProps = {
  view: string | null;
  onClose: () => void;
  onBack?: () => void;
  children: ReactNode;
  bottomInset?: number;
  dismissible?: boolean;
  accessibilityLabel?: string;
  overlay?: ReactNode;
  className?: string;
  disableAnimation?: boolean;
};

export function MorphingModal({
  view,
  onClose,
  onBack,
  children,
  bottomInset = 0,
  dismissible = true,
  accessibilityLabel,
  overlay,
  className = '',
  disableAnimation = false,
}: MorphingModalProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const window = useWindowDimensions();
  const open = view !== null;

  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);
  const shown = useRef(view);
  if (view !== null) shown.current = view;
  const latest = useRef(new Map<string, ReactNode>());
  if (view !== null) latest.current.set(view, children);
  const items = usePresence(present ? shown.current : null, children, () => VIEW_OUT.duration);

  const progress = useSharedValue(0);
  const drag = useSharedValue(0);
  const height = useSharedValue(0);
  const [measured, setMeasured] = useState(false);
  const measuredRef = useRef(false);

  const hide = useCallback(() => {
    latest.current.clear();
    setPresent(false);
    setMeasured(false);
    measuredRef.current = false;
    drag.value = 0;
  }, [drag]);

  useEffect(() => {
    if (!present) return;
    if (open) {
      if (!measured) return;
      progress.value = reduce ? withTiming(1, { duration: 160 }) : withSpring(1, SPRING_OPEN);
    } else {
      progress.value = withTiming(0, reduce ? { duration: 140 } : CLOSE, (done) => {
        if (done) scheduleOnRN(hide);
      });
    }
  }, [hide, measured, open, present, progress, reduce]);

  const onMeasure = useCallback(
    (next: number) => {
      if (!measuredRef.current) {
        height.value = next;
        measuredRef.current = true;
        setMeasured(true);
        return;
      }
      height.value = reduce ? next : withSpring(next, SPRING_MORPH);
    },
    [height, reduce],
  );

  const close = useCallback(() => {
    if (open) onClose();
  }, [onClose, open]);

  const travel = window.height * 0.6;
  const pan = Gesture.Pan()
    .enabled(dismissible && open)
    .activeOffsetY(10)
    .failOffsetX([-16, 16])
    .onUpdate((event) => {
      drag.value =
        event.translationY > 0 ? event.translationY : -Math.sqrt(-event.translationY) * 3;
    })
    .onEnd((event) => {
      if (event.translationY > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) {
        scheduleOnRN(close);
      } else {
        drag.value = withSpring(0, SPRING_OPEN);
      }
    });

  const panelStyle = useAnimatedStyle(() => {
    const p = progress.value;
    if (reduce) return { opacity: p, transform: [{ translateY: drag.value }] };
    return {
      opacity: Math.min(1, p * 2),
      transform: [
        { translateY: (1 - p) * travel + Math.max(-40, drag.value) },
        { scale: 0.96 + 0.04 * Math.min(1, p) },
      ],
    };
  });
  const sizeStyle = useAnimatedStyle(() => ({ height: height.value }));
  const scrimStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, progress.value) * (1 - Math.min(0.6, Math.max(0, drag.value) / 400)),
  }));

  if (!present) return null;

  return (
    <Overlay onRequestClose={() => (onBack ? onBack() : close())}>
      <Animated.View style={[StyleSheet.absoluteFill, scrimStyle]} className="bg-foreground/25">
        <Pressable
          accessibilityLabel="Close"
          accessibilityRole="button"
          style={StyleSheet.absoluteFill}
          onPress={dismissible ? close : undefined}
        />
      </Animated.View>
      <View
        pointerEvents="box-none"
        style={[styles.layer, { paddingBottom: Math.max(EDGE, bottomInset - 20) }]}
      >
        <GestureDetector gesture={pan}>
          <Animated.View
            accessibilityViewIsModal
            accessibilityLabel={accessibilityLabel}
            style={[styles.card, panelStyle]}
            className={`border border-border bg-background ${className}`}
          >
            <ModalContext.Provider value={{ close, reduce }}>
              <Animated.View style={[styles.clip, sizeStyle]}>
                {items.map((item) => (
                  <ViewLayer
                    key={item.key}
                    appear={item.appear && measured}
                    exiting={item.exiting}
                    reduce={reduce}
                    onMeasure={item.exiting ? undefined : onMeasure}
                  >
                    {latest.current.get(item.key) ?? item.value}
                  </ViewLayer>
                ))}
              </Animated.View>
            </ModalContext.Provider>
            {overlay ? (
              <View pointerEvents="none" style={styles.overlay}>
                {overlay}
              </View>
            ) : null}
          </Animated.View>
        </GestureDetector>
      </View>
    </Overlay>
  );
}

function ViewLayer({
  appear,
  exiting,
  reduce,
  onMeasure,
  children,
}: {
  appear: boolean;
  exiting: boolean;
  reduce: boolean;
  onMeasure?: (height: number) => void;
  children: ReactNode;
}) {
  const shown = useSharedValue(appear ? 0 : 1);

  useEffect(() => {
    const target = exiting ? 0 : 1;
    shown.value = withTiming(target, exiting ? VIEW_OUT : VIEW_IN);
  }, [exiting, shown]);

  const style = useAnimatedStyle(() => {
    const p = shown.value;
    if (reduce) return { opacity: p };
    const offset = exiting ? -10 : 10;
    return {
      opacity: p,
      transform: [{ translateY: (1 - p) * offset }, { scale: 0.98 + 0.02 * p }],
    };
  });

  return (
    <Animated.View
      pointerEvents={exiting ? 'none' : 'auto'}
      accessibilityElementsHidden={exiting}
      importantForAccessibility={exiting ? 'no-hide-descendants' : 'auto'}
      onLayout={({ nativeEvent }) => onMeasure?.(nativeEvent.layout.height)}
      style={[styles.view, style]}
    >
      {children}
    </Animated.View>
  );
}

export type MorphingModalHeaderProps = {
  title?: string;
  icon?: ReactNode;
  onBack?: () => void;
  className?: string;
};

export function MorphingModalHeader({
  title,
  icon,
  onBack,
  className = '',
}: MorphingModalHeaderProps) {
  const { close } = useModalContext('MorphingModalHeader');
  const { color: muted } = useResolveClassNames('text-muted');

  return (
    <View className={`mb-4 min-h-8 flex-row items-center gap-3 ${className}`}>
      {onBack ? (
        <HeaderButton accessibilityLabel="Back" onPress={onBack}>
          <ArrowGlyph back size={16} color={muted} strokeWidth={2.2} />
        </HeaderButton>
      ) : null}
      {icon}
      <Text
        accessibilityRole="header"
        numberOfLines={1}
        className="flex-1 text-[17px] font-semibold text-foreground"
      >
        {title}
      </Text>
      <HeaderButton accessibilityLabel="Close" onPress={close}>
        <CrossGlyph size={14} color={muted} strokeWidth={2.4} />
      </HeaderButton>
    </View>
  );
}

function HeaderButton({
  accessibilityLabel,
  onPress,
  children,
}: {
  accessibilityLabel: string;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={6}
      onPress={onPress}
      className="h-8 w-8 items-center justify-center rounded-full bg-foreground/5 active:bg-foreground/10"
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: EDGE,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 36,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  clip: { overflow: 'hidden' },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  view: { position: 'absolute', top: 0, left: 0, right: 0, padding: 20 },
});
