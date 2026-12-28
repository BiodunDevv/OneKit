import { useEffect, useRef, useState } from 'react';
import { Text, type TextProps } from 'react-native';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';

const DEFAULT_GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@$?/';
const FRAME = 40;

export type TextScrambleProps = Omit<TextProps, 'children'> & {
  text: string;
  duration?: number;
  glyphs?: string;
  disableAnimation?: boolean;
  className?: string;
};

export function TextScramble({
  text,
  duration,
  glyphs = DEFAULT_GLYPHS,
  disableAnimation = false,
  className = '',
  accessibilityLabel,
  ...props
}: TextScrambleProps) {
  const reducedMotion = useReducedMotionPreference();
  const animate = !reducedMotion && !disableAnimation;
  const [display, setDisplay] = useState(text);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      setDisplay(text);
      return;
    }
    if (!animate || !glyphs) {
      setDisplay(text);
      return;
    }

    const characters = Array.from(text);
    const total = duration ?? Math.min(760, Math.max(420, characters.length * 32));
    const startedAt = Date.now();
    let lastUpdate = 0;
    let frame = 0;

    const tick = () => {
      const now = Date.now();
      if (now - lastUpdate >= FRAME) {
        lastUpdate = now;
        const settled = Math.floor(Math.min((now - startedAt) / total, 1) * characters.length);
        setDisplay(
          characters
            .map((character, index) =>
              index < settled || character === ' '
                ? character
                : glyphs[Math.floor(Math.random() * glyphs.length)],
            )
            .join(''),
        );
      }
      if (now - startedAt < total) frame = requestAnimationFrame(tick);
      else setDisplay(text);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, duration, glyphs, text]);

  return (
    <Text {...props} accessibilityLabel={accessibilityLabel ?? text} className={className}>
      {animate ? display : text}
    </Text>
  );
}
