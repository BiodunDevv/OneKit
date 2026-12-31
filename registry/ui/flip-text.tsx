'use client';

import type React from 'react';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface FlipTextProps {
  className?: string;

  children: string;

  duration?: number;

  delay?: number;

  loop?: boolean;

  separator?: string;

  together?: boolean;
}

export function FlipText({
  className,
  children,
  duration = 2.2,
  delay = 0,
  loop = true,
  separator = ' ',
  together = false,
}: FlipTextProps) {
  const words = useMemo(() => children.split(separator), [children, separator]);
  const totalChars = children.length;

  const getCharIndex = (wordIndex: number, charIndex: number) => {
    let index = 0;
    for (let i = 0; i < wordIndex; i++) {
      index += words[i]!.length + (separator === ' ' ? 1 : separator.length);
    }
    return index + charIndex;
  };

  return (
    <div
      className={cn('flip-text-wrapper inline-block leading-none', className)}
      style={{ perspective: '1000px' }}
    >
      <style>{`
        .flip-char {
          color: inherit;
          -webkit-text-fill-color: transparent;
          height: 1.2em;
          line-height: 1.2em;
          vertical-align: middle;
          transform-style: preserve-3d;
          will-change: transform;
          animation: ok-flip var(--flip-duration, 2.2s) var(--flip-delay, 0s) var(--flip-iteration, infinite) ease;
        }
        .flip-char::before, .flip-char::after {
          color: inherit;
          -webkit-text-fill-color: currentColor;
          content: attr(data-char);
          position: absolute;
          top: 50%;
          left: 50%;
          height: 100%;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          backface-visibility: hidden;
          will-change: opacity;
          animation: ok-flip-fade var(--flip-duration, 2.2s) var(--flip-delay, 0s) var(--flip-iteration, infinite) ease;
        }
        .flip-char::after { transform: translate(-50%, -50%) translateZ(0.6em); }
        .flip-char::before {
          transform: translate(-50%, -50%) rotateX(-90deg) translateZ(0.6em);
          opacity: 0;
          --opacity: 1;
        }
        @keyframes ok-flip { 0% { transform: rotateX(0deg); } 25%, 100% { transform: rotateX(90deg); } }
        @keyframes ok-flip-fade { 0% { opacity: 1; } 30%, 100% { opacity: var(--opacity, 0); } }
        @media (prefers-reduced-motion: reduce) {
          .flip-char, .flip-char::after { animation: none; }
          .flip-char::before { animation: none; opacity: 0; }
        }
      `}</style>
      {words.map((word, wordIndex) => {
        const chars = word.split('');

        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
            key={wordIndex}
            className="word inline-block whitespace-nowrap"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {chars.map((char, charIndex) => {
              const currentGlobalIndex = getCharIndex(wordIndex, charIndex);

              let calculatedDelay = delay;
              if (!together) {
                const normalizedIndex = currentGlobalIndex / totalChars;
                const sineValue = Math.sin(normalizedIndex * (Math.PI / 2));
                calculatedDelay = sineValue * (duration * 0.25) + delay;
              }

              return (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
                  key={charIndex}
                  className="flip-char inline-block relative"
                  data-char={char}
                  style={
                    {
                      '--flip-duration': `${duration}s`,
                      '--flip-delay': `${calculatedDelay}s`,
                      '--flip-iteration': loop ? 'infinite' : '1',
                      transformStyle: 'preserve-3d',
                    } as React.CSSProperties
                  }
                >
                  {char}
                </span>
              );
            })}
            {separator === ' ' && wordIndex < words.length - 1 && (
              <span className="whitespace inline-block">&nbsp;</span>
            )}
            {separator !== ' ' && wordIndex < words.length - 1 && (
              <span className="separator inline-block">{separator}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default FlipText;
