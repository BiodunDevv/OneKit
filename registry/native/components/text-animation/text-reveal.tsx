import { useEffect } from 'react';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { EASE_OUT } from '../../styles/motion';

const DEFAULT_SPRING = { stiffness: 140, damping: 26, mass: 1.2 };

type Offset = number | `${number}%`;

export type TextRevealProps = Omit<ViewProps, 'children'> & {
  text: string | string[];
  split?: 'word' | 'char';
  stagger?: number;
  delay?: number;
  yOffset?: Offset;
  spring?: { stiffness?: number; damping?: number; mass?: number };
  className?: string;
  disableAnimation?: boolean;
};

type WordGroup = { text: string; trailing: string };

function toWordGroups(line: string): WordGroup[] {
  const chunks = line.match(/\S+\s*|\s+/g) ?? [];
  return chunks.map((chunk) => {
    const text = chunk.replace(/\s+$/, '');
    return { text, trailing: chunk.slice(text.length) };
  });
}

const keepSpaces = (value: string) => value.replace(/ /g, ' ');

function Unit({
  text,
  delay,
  offset,
  spring,
  reduce,
  className,
}: {
  text: string;
  delay: number;
  offset: Offset;
  spring: typeof DEFAULT_SPRING;
  reduce: boolean;
  className: string;
}) {
  const rise = useSharedValue(0);
  const fade = useSharedValue(0);
  const height = useSharedValue(0);

  useEffect(() => {
    if (reduce) {
      fade.value = withDelay(delay * 0.3, withTiming(1, { duration: 250, easing: EASE_OUT }));
      rise.value = 1;
      return;
    }
    const { stiffness, damping, mass } = spring;
    rise.value = withDelay(delay, withSpring(1, { stiffness, damping, mass }));
    fade.value = withDelay(delay, withTiming(1, { duration: 700, easing: EASE_OUT }));
  }, [delay, fade, reduce, rise, spring.stiffness, spring.damping, spring.mass]);

  const percent = typeof offset === 'string' ? Number.parseFloat(offset) : null;

  const animatedStyle = useAnimatedStyle(() => {
    const distance = percent === null ? (offset as number) : (height.value * percent) / 100;
    return {
      opacity: fade.value,
      transform: [{ translateY: (1 - rise.value) * distance }],
    };
  });

  return (
    <Animated.View
      style={animatedStyle}
      onLayout={({ nativeEvent: { layout } }) => {
        height.value = layout.height;
      }}
    >
      <Text className={className}>{keepSpaces(text)}</Text>
    </Animated.View>
  );
}

export function TextReveal({
  text,
  split = 'word',
  stagger = 90,
  delay = 0,
  yOffset = '40%',
  spring,
  className = '',
  disableAnimation = false,
  accessibilityLabel,
  ...props
}: TextRevealProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const lines = Array.isArray(text) ? text : [text];
  const physics = { ...DEFAULT_SPRING, ...spring };
  let unitIndex = 0;

  const renderUnit = (unit: string, key: string) => {
    const unitDelay = delay + unitIndex * stagger;
    unitIndex += 1;
    return (
      <Unit
        key={key}
        text={unit}
        delay={unitDelay}
        offset={yOffset}
        spring={physics}
        reduce={reduce}
        className={className}
      />
    );
  };

  return (
    <View {...props} accessible accessibilityLabel={accessibilityLabel ?? lines.join('\n')}>
      {lines.map((line, lineIndex) => (
        <View key={`${lineIndex}-${line}`} style={styles.line}>
          {toWordGroups(line).map((group, groupIndex) => {
            const whole = group.text + group.trailing;
            const key = `${groupIndex}-${whole}`;
            if (split !== 'char') return renderUnit(whole, key);
            return (
              <View key={key} style={styles.word}>
                {Array.from(whole).map((char, charIndex) =>
                  renderUnit(char, `${charIndex}-${char}`),
                )}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', flexWrap: 'wrap' },
  word: { flexDirection: 'row' },
});
