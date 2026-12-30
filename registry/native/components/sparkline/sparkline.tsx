import type { ComponentProps, ComponentType } from 'react';
import { type Ref, useEffect, useId, useState } from 'react';
import { type ColorValue, View, type ViewInstance, type ViewProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useResolveClassNames } from 'uniwind';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { pointY, useChartShape } from '../../primitives/chart-path';
import { motion } from '../../styles/motion';

const AnimatedPath = Animated.createAnimatedComponent(
  Path as ComponentType<ComponentProps<typeof Path>>,
);

export type SparklineLabels = {
  summary: string;
};

export const sparklineLabels: SparklineLabels = {
  summary: 'Trend from {first} to {last}',
};

export type SparklineProps = Omit<ViewProps, 'children'> & {
  values: number[];
  height?: number;
  strokeWidth?: number;
  color?: ColorValue;
  fill?: boolean;
  showEnd?: boolean;
  min?: number;
  max?: number;
  disableAnimation?: boolean;
  labels?: Partial<SparklineLabels>;
  className?: string;
  ref?: Ref<ViewInstance>;
};

export function Sparkline({
  values,
  height = 32,
  strokeWidth = 2,
  color,
  fill = true,
  showEnd = true,
  min,
  max,
  disableAnimation = false,
  labels,
  className = '',
  style,
  accessibilityLabel,
  ref,
  ...props
}: SparklineProps) {
  const text = { ...sparklineLabels, ...labels };
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const { color: primary } = useResolveClassNames('text-primary');
  const { backgroundColor: page } = useResolveClassNames('bg-background');
  const stroke = color ?? primary;
  const fillId = `spark-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [width, setWidth] = useState(0);
  const dot = showEnd ? strokeWidth * 3.5 : 0;
  const pad = Math.max(strokeWidth, dot / 2) + 1;

  const shape = useChartShape(
    values,
    { width, height, padTop: pad, padBottom: pad, padX: pad, min, max },
    animate,
  );

  const landed = useSharedValue(animate ? 0 : 1);
  useEffect(() => {
    if (!width || !values.length) return;
    if (!animate) {
      landed.value = 1;
      return;
    }
    landed.value = 0;
    landed.value = withDelay(560, withSpring(1, motion.press));
  }, [values.length, width > 0, animate]);

  const end = useAnimatedStyle(() => {
    const n = shape.xs.value.length;
    const x = shape.xs.value[n - 1] ?? 0;
    const y = pointY(shape.from, shape.to, shape.morph, n - 1);
    return {
      opacity: n ? landed.value : 0,
      transform: [
        { translateX: x - dot / 2 },
        { translateY: y - dot / 2 },
        { scale: landed.value },
      ],
    };
  });

  const first = values[0] ?? 0;
  const last = values[values.length - 1] ?? 0;
  const summary = text.summary
    .replace('{first}', String(first))
    .replace('{last}', String(last))
    .replace('{low}', String(values.length ? Math.min(...values) : 0))
    .replace('{high}', String(values.length ? Math.max(...values) : 0));

  return (
    <View
      {...props}
      ref={ref}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? summary}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
        props.onLayout?.(event);
      }}
      style={[{ height }, style]}
      className={className}
    >
      {width ? (
        <Svg width={width} height={height}>
          {fill ? (
            <>
              <Defs>
                <LinearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={stroke} stopOpacity={0.2} />
                  <Stop offset="1" stopColor={stroke} stopOpacity={0} />
                </LinearGradient>
              </Defs>
              <AnimatedPath fill={`url(#${fillId})`} animatedProps={shape.areaProps} />
            </>
          ) : null}
          <AnimatedPath
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animatedProps={shape.lineProps}
          />
        </Svg>
      ) : null}
      {showEnd ? (
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              width: dot,
              height: dot,
              borderRadius: dot / 2,
              backgroundColor: stroke,
              borderWidth: Math.max(1, strokeWidth * 0.75),
              borderColor: page,
            },
            end,
          ]}
        />
      ) : null}
    </View>
  );
}
