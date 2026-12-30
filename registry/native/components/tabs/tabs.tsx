import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  type LayoutRectangle,
  Platform,
  Pressable,
  type PressableProps,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
  type ViewProps,
} from 'react-native';
import Animated, {
  ReduceMotion,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useResolveClassNames } from 'uniwind';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { type IconSource, renderIcon } from '../../primitives/render-icon';
import { clear } from '../../styles/colors';
import { EASE_OUT, SPRING_SWAP } from '../../styles/motion';

export type TabsVariant = 'pill' | 'segment' | 'underline';
export type TabsIcons = 'always' | 'selected';

const INDICATOR_SPRING = {
  stiffness: 245,
  damping: 36,
  mass: 1.2,
  reduceMotion: ReduceMotion.System,
} as const;
const CONTENT_FADE = {
  duration: 180,
  easing: EASE_OUT,
  reduceMotion: ReduceMotion.System,
};
const SLACK = 1;
const ICON_SIZE = 14;
const ICON_GAP = 6;
const EDGE_FADE = 24;
const REVEAL_MARGIN = EDGE_FADE + 8;
const fadeColors: Record<TabsVariant, string> = {
  pill: 'bg-surface',
  segment: 'bg-surface',
  underline: 'bg-background',
};

function transparentOf(color: string) {
  const hex = color.match(/^#([0-9a-f]{6})$/i)?.[1];
  if (hex) {
    const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    return `${clear(r, g, b)}`;
  }
  const rgb = color.match(/^rgba?\(([^,]+),([^,]+),([^,)]+)/);
  if (rgb) return `${clear(rgb[1], rgb[2], rgb[3])}`;
  return 'transparent';
}

function fadeStyle(color: string, toward: 'left' | 'right') {
  const gradient = `linear-gradient(to ${toward}, ${transparentOf(color)}, ${color})`;
  return Platform.OS === 'web'
    ? ({ backgroundImage: gradient } as object)
    : { experimental_backgroundImage: gradient };
}

const surfaces: Record<TabsVariant, string> = {
  pill: 'rounded-full bg-surface',
  segment: 'rounded-lg bg-surface',
  underline: '',
};
const lists: Record<TabsVariant, string> = {
  pill: 'p-1',
  segment: 'p-0.5',
  underline: 'border-b border-border',
};
const listGaps: Record<TabsVariant, number> = {
  pill: 4,
  segment: 0,
  underline: 4,
};
const triggers: Record<TabsVariant, string> = {
  pill: 'px-3.5 py-1.5 rounded-full',
  segment: 'px-3.5 py-1.5 rounded-md',
  underline: 'min-h-11 px-3 pt-1 pb-2.5',
};
const indicatorRadius: Record<TabsVariant, number> = {
  pill: 9999,
  segment: 8,
  underline: 0,
};

type TabsContextValue = {
  value: string;
  select: (value: string) => void;
  variant: TabsVariant;
  icons: TabsIcons;
  animate: boolean;
};

type TabWidths = { folded: number; open: number };

type Indicator = {
  x: SharedValue<number>;
  width: SharedValue<number>;
  visible: SharedValue<number>;
  report: (value: string, layout: LayoutRectangle, widths: TabWidths) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);
const IndicatorContext = createContext<Indicator | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tabs parts must be rendered inside Tabs.');
  return context;
}

export type TabsProps = ViewProps & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
  icons?: TabsIcons;
  disableAnimation?: boolean;
  className?: string;
};

export function Tabs({
  value: valueProp,
  defaultValue = '',
  onValueChange,
  variant = 'pill',
  icons = 'always',
  disableAnimation = false,
  ...props
}: TabsProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = valueProp ?? uncontrolled;
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;

  const context = useMemo<TabsContextValue>(
    () => ({
      value,
      variant,
      icons,
      animate,
      select: (next) => {
        if (valueProp === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
    }),
    [animate, icons, onValueChange, value, valueProp, variant],
  );

  return (
    <TabsContext.Provider value={context}>
      <View {...props} />
    </TabsContext.Provider>
  );
}

export type TabsListProps = Omit<ViewProps, 'children'> & {
  children: ReactNode;
  className?: string;
  indicatorClassName?: string;
};

export function TabsList({
  children,
  className = '',
  indicatorClassName,
  ...props
}: TabsListProps) {
  const { value, variant, animate } = useTabs();
  const layouts = useRef(new Map<string, LayoutRectangle>());
  const widths = useRef(new Map<string, TabWidths>());
  const heading = useRef<LayoutRectangle | null>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const scrollX = useRef(0);
  const viewportWidth = useRef(0);
  const contentWidth = useRef(0);
  const [edges, setEdges] = useState({ start: false, end: false });
  const { backgroundColor: fadeColor } = useResolveClassNames(fadeColors[variant]);
  const valueRef = useRef(value);
  valueRef.current = value;
  const animateRef = useRef(animate);
  animateRef.current = animate;

  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const width = useSharedValue(0);
  const height = useSharedValue(0);
  const visible = useSharedValue(0);

  const updateEdges = useCallback(() => {
    const max = contentWidth.current - viewportWidth.current;
    const next = {
      start: scrollX.current > 1,
      end: max > 1 && scrollX.current < max - 1,
    };
    setEdges((current) =>
      current.start === next.start && current.end === next.end ? current : next,
    );
  }, []);

  const reveal = useCallback((layout: LayoutRectangle) => {
    const viewport = viewportWidth.current;
    if (!viewport || contentWidth.current <= viewport + 1) return;
    const start = scrollX.current;
    let target = start;
    if (layout.x < start + REVEAL_MARGIN) {
      target = layout.x - REVEAL_MARGIN;
    } else if (layout.x + layout.width > start + viewport - REVEAL_MARGIN) {
      target = layout.x + layout.width - viewport + REVEAL_MARGIN;
    }
    if (target !== start) {
      scrollRef.current?.scrollTo({
        x: Math.max(0, target),
        animated: animateRef.current,
      });
    }
  }, []);

  const settled = useCallback(
    (target: string): LayoutRectangle | null => {
      const layout = layouts.current.get(target);
      if (!layout) return null;
      const tabs = [...layouts.current.entries()].sort((a, b) => a[1].x - b[1].x);
      let x = tabs[0]?.[1].x ?? 0;
      for (const [item] of tabs) {
        const size = widths.current.get(item);
        const width = size ? (item === target ? size.open : size.folded) : 0;
        if (item === target) return { x, y: layout.y, width, height: layout.height };
        x += width + listGaps[variant];
      }
      return null;
    },
    [variant],
  );

  const move = useCallback(
    (target: string) => {
      const box = settled(target);
      if (!box) {
        visible.value = 0;
        heading.current = null;
        return;
      }
      const last = heading.current;
      if (
        last &&
        visible.value === 1 &&
        Math.abs(last.x - box.x) < 0.5 &&
        Math.abs(last.width - box.width) < 0.5 &&
        Math.abs(last.y - box.y) < 0.5 &&
        Math.abs(last.height - box.height) < 0.5
      ) {
        return;
      }
      heading.current = box;
      y.value = box.y;
      height.value = box.height;
      if (visible.value === 0 || !animateRef.current) {
        x.value = box.x;
        width.value = box.width;
      } else {
        x.value = withSpring(box.x, INDICATOR_SPRING);
        width.value = withSpring(box.width, INDICATOR_SPRING);
      }
      visible.value = 1;
      reveal(box);
    },
    [height, reveal, settled, visible, width, x, y],
  );

  useEffect(() => {
    move(value);
  }, [move, value]);

  const report = useCallback(
    (item: string, layout: LayoutRectangle, size: TabWidths) => {
      layouts.current.set(item, layout);
      widths.current.set(item, size);
      move(valueRef.current);
    },
    [move],
  );

  const indicator = useMemo<Indicator>(
    () => ({ x, width, visible, report }),
    [report, visible, width, x],
  );

  const indicatorStyle = useAnimatedStyle(() =>
    variant === 'underline'
      ? {
          opacity: visible.value,
          width: width.value,
          transform: [{ translateX: x.value }],
        }
      : {
          opacity: visible.value,
          width: width.value,
          height: height.value,
          transform: [{ translateX: x.value }, { translateY: y.value }],
        },
  );

  return (
    <IndicatorContext.Provider value={indicator}>
      <View
        {...props}
        className={`self-start max-w-full overflow-hidden ${surfaces[variant]} ${className}`}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scroller}
          scrollEventThrottle={16}
          onScroll={(event) => {
            scrollX.current = event.nativeEvent.contentOffset.x;
            updateEdges();
          }}
          onLayout={(event) => {
            viewportWidth.current = event.nativeEvent.layout.width;
            updateEdges();
          }}
          onContentSizeChange={(width) => {
            contentWidth.current = width;
            updateEdges();
          }}
        >
          <View
            accessibilityRole="tablist"
            className={`flex-row items-center ${lists[variant]}`}
            style={{ gap: listGaps[variant] }}
          >
            <Animated.View
              className={indicatorClassName ?? 'bg-primary'}
              style={[
                variant === 'underline' ? styles.underline : styles.indicator,
                { borderRadius: indicatorRadius[variant] },
                indicatorStyle,
              ]}
            />
            {children}
          </View>
        </ScrollView>
        {edges.start && fadeColor ? (
          <View style={[styles.fade, styles.fadeStart, fadeStyle(String(fadeColor), 'left')]} />
        ) : null}
        {edges.end && fadeColor ? (
          <View style={[styles.fade, styles.fadeEnd, fadeStyle(String(fadeColor), 'right')]} />
        ) : null}
      </View>
    </IndicatorContext.Provider>
  );
}

export type TabsTriggerProps = Omit<PressableProps, 'children' | 'style' | 'onPress'> & {
  value: string;
  icon?: IconSource;
  children: ReactNode;
  className?: string;
  onPress?: PressableProps['onPress'];
};

function TabLabel({ children, className }: { children: ReactNode; className: string }) {
  return typeof children === 'string' || typeof children === 'number' ? (
    <Text numberOfLines={1} className={`text-sm font-medium ${className}`}>
      {children}
    </Text>
  ) : (
    children
  );
}

function TabContent({
  children,
  className,
  icon,
  color,
  iconStyle,
}: {
  children: ReactNode;
  className: string;
  icon?: IconSource;
  color: string | undefined;
  iconStyle: object;
}) {
  const label = <TabLabel className={className}>{children}</TabLabel>;
  if (icon == null) return label;
  return (
    <View style={styles.content}>
      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.icon, iconStyle]}
      >
        {renderIcon(icon, { size: ICON_SIZE, color })}
      </Animated.View>
      {label}
    </View>
  );
}

function clamp01(value: number) {
  'worklet';
  return Math.min(1, Math.max(0, value));
}

function overlap(
  left: number,
  width: number,
  indicatorX: number,
  indicatorWidth: number,
  visible: number,
) {
  'worklet';
  const start = Math.min(width, Math.max(0, indicatorX - left));
  const end = Math.min(width, Math.max(0, left + width - (indicatorX + indicatorWidth)));
  const hidden = visible === 0 || start + end >= width;
  return hidden ? { start: 0, end: 0, hidden } : { start, end, hidden };
}

export function TabsTrigger({
  value,
  icon,
  children,
  className = '',
  disabled,
  accessibilityState,
  onLayout,
  onPress,
  ...props
}: TabsTriggerProps) {
  const { value: current, select, variant, icons, animate } = useTabs();
  const indicator = useContext(IndicatorContext);
  if (!indicator) throw new Error('TabsTrigger must be rendered in TabsList.');
  const selected = current === value;
  const underline = variant === 'underline';
  const labelClass = underline && selected ? 'text-foreground' : 'text-muted';
  const { color: labelColor } = useResolveClassNames(labelClass);
  const { color: onPrimary } = useResolveClassNames('text-on-primary');

  const shown = icons === 'always' || selected;
  const reveal = useSharedValue(shown ? 1 : 0);
  const slot = icon != null && icons === 'selected' ? ICON_SIZE + ICON_GAP : 0;
  const left = useSharedValue(0);
  const folded = useSharedValue(0);
  const sizes = useRef<TabWidths | null>(null);
  const layout = useRef<LayoutRectangle | null>(null);
  const resting = useRef(true);
  const shownRef = useRef(shown);
  shownRef.current = shown;

  const measure = useCallback(
    (next: LayoutRectangle) => {
      const base = next.width - (shownRef.current ? slot : 0);
      sizes.current = { folded: base, open: base + slot };
      folded.value = base;
    },
    [folded, slot],
  );

  useEffect(() => {
    if (!animate) {
      reveal.value = shown ? 1 : 0;
      return;
    }
    resting.current = false;
    const rest = () => {
      resting.current = true;
      if (!layout.current) return;
      measure(layout.current);
      if (sizes.current) indicator.report(value, layout.current, sizes.current);
    };
    reveal.value = withSpring(shown ? 1 : 0, SPRING_SWAP, (finished) => {
      if (finished) scheduleOnRN(rest);
    });
  }, [animate, indicator, measure, reveal, shown, value]);
  const iconStyle = useAnimatedStyle(() => {
    const open = clamp01(reveal.value);
    return {
      width: ICON_SIZE * open,
      marginRight: ICON_GAP * open,
      opacity: open,
      transform: [{ scale: 0.6 + 0.4 * reveal.value }],
    };
  });
  const clipStyle = useAnimatedStyle(() => {
    const { start, end, hidden } = overlap(
      left.value,
      folded.value + slot * clamp01(reveal.value),
      indicator.x.value,
      indicator.width.value,
      indicator.visible.value,
    );
    return { opacity: hidden ? 0 : 1, left: start, right: end };
  });
  const innerStyle = useAnimatedStyle(() => {
    const { start, end } = overlap(
      left.value,
      folded.value + slot * clamp01(reveal.value),
      indicator.x.value,
      indicator.width.value,
      indicator.visible.value,
    );
    return { left: -start - SLACK, right: -end - SLACK };
  });

  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{
        ...accessibilityState,
        selected,
        disabled: disabled ?? false,
      }}
      aria-selected={selected}
      disabled={disabled}
      className={`shrink-0 items-center justify-center ${triggers[variant]} ${disabled ? 'opacity-50' : ''} ${className}`}
      onLayout={(event) => {
        const next = event.nativeEvent.layout;
        layout.current = next;
        left.value = next.x;
        if (resting.current || !sizes.current) measure(next);
        if (sizes.current) indicator.report(value, next, sizes.current);
        onLayout?.(event);
      }}
      onPress={(event) => {
        onPress?.(event);
        if (!event.defaultPrevented) select(value);
      }}
    >
      <TabContent
        className={labelClass}
        icon={icon}
        color={labelColor == null ? undefined : String(labelColor)}
        iconStyle={iconStyle}
      >
        {children}
      </TabContent>
      {underline ? null : (
        <Animated.View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          aria-hidden
          style={[styles.clip, clipStyle]}
        >
          <Animated.View
            className={`items-center justify-center ${triggers[variant]}`}
            style={[styles.clipInner, innerStyle]}
          >
            <TabContent
              className="text-on-primary"
              icon={icon}
              color={onPrimary == null ? undefined : String(onPrimary)}
              iconStyle={iconStyle}
            >
              {children}
            </TabContent>
          </Animated.View>
        </Animated.View>
      )}
    </Pressable>
  );
}

export type TabsContentProps = ViewProps & {
  value: string;
  className?: string;
};

export function TabsContent({ value, className = '', style, ...props }: TabsContentProps) {
  const { value: current, animate } = useTabs();
  const active = current === value;
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!active) return;
    progress.value = 0;
    progress.value = withTiming(1, CONTENT_FADE);
  }, [active, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: animate ? 4 * (1 - progress.value) : 0 }],
  }));

  if (!active) return null;
  return (
    <Animated.View {...props} className={`mt-4 ${className}`} style={[style, animatedStyle]} />
  );
}

const styles = StyleSheet.create({
  scroller: { flexGrow: 0 },
  fade: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: EDGE_FADE,
    pointerEvents: 'none',
  },
  fadeStart: { left: 0 },
  fadeEnd: { right: 0 },
  indicator: { position: 'absolute', left: 0, top: 0 },
  underline: { position: 'absolute', left: 0, bottom: -1, height: 1 },
  clip: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  clipInner: { position: 'absolute', top: 0, bottom: 0 },
  content: { flexDirection: 'row', alignItems: 'center' },
  icon: {
    height: ICON_SIZE,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
