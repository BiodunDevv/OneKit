import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import Animated, {
  cancelAnimation,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useResolveClassNames } from 'uniwind';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { GlyphRow } from '../../primitives/glyph-row';
import { palette } from '../../styles/colors';
import { EASE_IN_OUT, EASE_OUT } from '../../styles/motion';

const PALETTE = [palette.blue, palette.indigo, palette.violet, palette.pink, palette.amber];
const TRAIL = 0.14;
const SWEEP_START = -TRAIL;
const SWEEP_END = 1 + TRAIL;

export type ChromaticTextRevealProps = Omit<ViewProps, 'children'> & {
  prefix: string;
  words: string[];
  colors?: string[];
  duration?: number;
  delay?: number;
  pauseDuration?: number;
  loop?: boolean;
  className?: string;
  disableAnimation?: boolean;
};

function Word({
  word,
  className,
  palette,
  foreground,
  duration,
  delay,
  reduce,
  onRevealed,
}: {
  word: string;
  className: string;
  palette: string[];
  foreground: string;
  duration: number;
  delay: number;
  reduce: boolean;
  onRevealed: () => void;
}) {
  const sweep = useSharedValue(reduce ? SWEEP_END : SWEEP_START);
  const revealedRef = useRef(onRevealed);
  revealedRef.current = onRevealed;
  const enter = useSharedValue(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) return;
    enter.value = withTiming(1, { duration: 360, easing: EASE_OUT });
    sweep.value = withDelay(delay, withTiming(SWEEP_END, { duration, easing: EASE_IN_OUT }));
    const timer = setTimeout(() => revealedRef.current(), delay + duration);
    return () => {
      clearTimeout(timer);
      cancelAnimation(sweep);
    };
  }, [delay, duration, enter, reduce, sweep]);

  const stops = palette.map((_, index) =>
    palette.length === 1 ? 0 : -TRAIL + (index / (palette.length - 1)) * TRAIL * 2,
  );

  const colorAt = (s: number, position: number) => {
    'worklet';
    const offset = position - s;
    if (offset < -TRAIL) return { color: foreground, opacity: 1 };
    if (offset > TRAIL) return { color: foreground, opacity: 0 };
    return {
      color:
        palette.length === 1
          ? (palette[0] ?? foreground)
          : interpolateColor(offset, stops, palette),
      opacity: 1,
    };
  };

  const enterStyle = useAnimatedStyle(() => ({
    opacity: 0.56 + 0.44 * Math.min(1, enter.value * (360 / 280)),
    transform: [{ translateY: 5 * (1 - enter.value) }],
  }));

  return (
    <Animated.View style={[styles.word, enterStyle]}>
      <GlyphRow text={word} className={className} progress={sweep} colorAt={colorAt} />
    </Animated.View>
  );
}

export function ChromaticTextReveal({
  prefix,
  words,
  colors = PALETTE,
  duration = 1200,
  delay = 0,
  pauseDuration = 800,
  loop = true,
  className = '',
  disableAnimation = false,
  accessibilityLabel,
  ...props
}: ChromaticTextRevealProps) {
  const reducedMotion = useReducedMotionPreference();
  const reduce = reducedMotion || disableAnimation;
  const { color: foreground } = useResolveClassNames('text-foreground');
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const palette = colors.length > 0 ? colors : PALETTE;
  const active = words.length > 0 ? index % words.length : 0;
  const word = words[active] ?? '';
  const sizing = Array.from(new Set(words));

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!revealed) return;
    const last = active === words.length - 1;
    if (reduce || words.length < 2 || (last && !loop)) return;
    const timer = setTimeout(() => {
      setRevealed(false);
      setIndex((current) => (current + 1) % words.length);
      setCycle((current) => current + 1);
    }, pauseDuration);
    return () => clearTimeout(timer);
  }, [active, loop, pauseDuration, reduce, revealed, words.length]);

  return (
    <View
      {...props}
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? `${prefix} ${word}`}
      style={[styles.sentence, props.style]}
    >
      <Text className={className}>
        {prefix}
        {words.length > 0 ? ' ' : null}
      </Text>
      {words.length > 0 ? (
        <View>
          {sizing.map((candidate) => (
            <Text key={candidate} className={className} style={styles.sizer}>
              {candidate}
            </Text>
          ))}
          <Word
            key={`${word}-${cycle}`}
            word={word}
            className={className}
            palette={palette}
            foreground={String(foreground ?? 'black')}
            duration={duration}
            delay={delay}
            reduce={reduce}
            onRevealed={() => setRevealed(true)}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sentence: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
  },
  sizer: { opacity: 0, height: 0, overflow: 'hidden' },
  word: { position: 'absolute', left: 0, top: 0 },
});
