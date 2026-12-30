'use client';

import type React from 'react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface GenerateButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Any theme colour, such as var(--success). */
  tone?: string;
  isGenerating?: boolean;
}

export function GenerateButton({
  tone = 'var(--info)',
  isGenerating: controlledIsGenerating,
  className,
  onClick,
  ...props
}: GenerateButtonProps) {
  const [isFocused, setIsFocused] = useState(false);

  const isGenerating = controlledIsGenerating !== undefined ? controlledIsGenerating : isFocused;

  return (
    <div className="relative inline-block group">
      <style>{`
        .gen-btn {
          --border-radius: 24px;
          --padding: 4px;
          --transition: 0.4s;
          --button-color: color-mix(in oklab, white 6%, black);
          --highlight: ${tone};

          user-select: none;
          display: flex;
          justify-content: center;
          padding: 0.5em 0.5em 0.5em 1.1em;
          font-family: "Poppins", "Inter", "Segoe UI", sans-serif;
          font-size: 1em;
          font-weight: 400;

          background-color: var(--button-color);

          box-shadow:
            inset 0px 1px 1px color-mix(in oklab, white 20%, transparent),
            inset 0px 2px 2px color-mix(in oklab, white 15%, transparent),
            inset 0px 4px 4px color-mix(in oklab, white 10%, transparent),
            inset 0px 8px 8px color-mix(in oklab, white 5%, transparent),
            inset 0px 16px 16px color-mix(in oklab, white 5%, transparent),
            0px -1px 1px color-mix(in oklab, black 2%, transparent),
            0px -2px 2px color-mix(in oklab, black 3%, transparent), 
            0px -4px 4px color-mix(in oklab, black 5%, transparent),
            0px -8px 8px color-mix(in oklab, black 6%, transparent), 
            0px -16px 16px color-mix(in oklab, black 8%, transparent);

          border: solid 1px color-mix(in oklab, white 13%, transparent);
          border-radius: var(--border-radius);
          cursor: pointer;

          transition: box-shadow var(--transition), border var(--transition), background-color var(--transition);
        }
        
        .gen-btn::before {
          content: "";
          position: absolute;
          top: calc(0px - var(--padding));
          left: calc(0px - var(--padding));
          width: calc(100% + var(--padding) * 2);
          height: calc(100% + var(--padding) * 2);
          border-radius: calc(var(--border-radius) + var(--padding));
          pointer-events: none;
          background-image: linear-gradient(0deg, color-mix(in oklab, black 27%, transparent), color-mix(in oklab, black 67%, transparent));

          z-index: -1;
          transition: box-shadow var(--transition), filter var(--transition);
          box-shadow: 0 -8px 8px -6px color-mix(in oklab, black 0%, transparent) inset, 
            0 -16px 16px -8px color-mix(in oklab, black 0%, transparent) inset,
            1px 1px 1px color-mix(in oklab, white 13%, transparent), 
            2px 2px 2px color-mix(in oklab, white 7%, transparent), 
            -1px -1px 1px color-mix(in oklab, black 13%, transparent),
            -2px -2px 2px color-mix(in oklab, black 7%, transparent);
        }
        
        .gen-btn::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: inherit;
          pointer-events: none;
          background-image: linear-gradient(
            0deg,
            color-mix(in oklab, white 100%, transparent),
            var(--highlight),
            color-mix(in oklab, var(--highlight) 50%, transparent),
            8%,
            transparent
          );
          background-position: 0 0;
          opacity: 0;
          transition: opacity var(--transition), filter var(--transition);
        }

        .gen-btn-letter {
          position: relative;
          display: inline-block;
          color: color-mix(in oklab, white 33%, transparent);
          animation: gen-letter-anim 2s ease-in-out infinite;
          transition: color var(--transition), text-shadow var(--transition), opacity var(--transition);
        }

        @keyframes gen-letter-anim {
          50% {
            text-shadow: 0 0 3px color-mix(in oklab, white 53%, transparent);
            color: color-mix(in oklab, white 100%, transparent);
          }
        }

        .gen-btn-svg {
          flex-grow: 1;
          height: 24px;
          margin-right: 0.5rem;
          fill: color-mix(in oklab, white 91%, black);
          animation: gen-flicker 2s linear infinite;
          animation-delay: 0.5s;
          filter: drop-shadow(0 0 2px color-mix(in oklab, white 60%, transparent));
          transition: fill var(--transition), filter var(--transition), opacity var(--transition);
        }
        
        @keyframes gen-flicker {
          50% { opacity: 0.3; }
        }

        .gen-txt-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 6.4em;
        }
        
        .gen-txt-1,
        .gen-txt-2 {
          position: absolute;
          word-spacing: -1em;
        }
        
        .gen-txt-1 {
          animation: gen-appear-anim 1s ease-in-out forwards;
        }
        
        .gen-txt-2 {
          opacity: 0;
        }
        
        @keyframes gen-appear-anim {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        .gen-btn[data-generating="true"] .gen-txt-1 {
          animation: gen-opacity-anim 0.3s ease-in-out forwards;
          animation-delay: 1s;
        }
        .gen-btn[data-generating="true"] .gen-txt-2 {
          animation: gen-opacity-anim 0.3s ease-in-out reverse forwards;
          animation-delay: 1s;
        }
        
        @keyframes gen-opacity-anim {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }

        .gen-btn[data-generating="true"] .gen-btn-letter {
          animation: gen-focused-letter-anim 1s ease-in-out forwards, gen-letter-anim 1.2s ease-in-out infinite;
          animation-delay: 0s, 1s;
        }
        
        @keyframes gen-focused-letter-anim {
          0%, 100% { filter: blur(0px); }
          50% {
            transform: scale(2);
            filter: blur(10px) brightness(150%) drop-shadow(-36px 12px 12px var(--highlight));
          }
        }
        
        .gen-btn[data-generating="true"] .gen-btn-svg {
          animation-duration: 1.2s;
          animation-delay: 0.2s;
        }

        .gen-btn[data-generating="true"]::before {
          box-shadow: 0 -8px 12px -6px color-mix(in oklab, white 20%, transparent) inset,
            0 -16px 16px -8px color-mix(in oklab, var(--highlight) 20%, transparent) inset,
            1px 1px 1px color-mix(in oklab, white 20%, transparent), 
            2px 2px 2px color-mix(in oklab, white 7%, transparent), 
            -1px -1px 1px color-mix(in oklab, black 13%, transparent),
            -2px -2px 2px color-mix(in oklab, black 7%, transparent);
        }
        
        .gen-btn[data-generating="true"]::after {
          opacity: 0.6;
          mask-image: linear-gradient(0deg, color-mix(in oklab, white 100%, transparent), transparent);
          filter: brightness(100%);
        }

        .gen-btn-letter:nth-child(1), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(1) { animation-delay: 0s; }
        .gen-btn-letter:nth-child(2), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(2) { animation-delay: 0.08s; }
        .gen-btn-letter:nth-child(3), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(3) { animation-delay: 0.16s; }
        .gen-btn-letter:nth-child(4), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(4) { animation-delay: 0.24s; }
        .gen-btn-letter:nth-child(5), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(5) { animation-delay: 0.32s; }
        .gen-btn-letter:nth-child(6), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(6) { animation-delay: 0.4s; }
        .gen-btn-letter:nth-child(7), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(7) { animation-delay: 0.48s; }
        .gen-btn-letter:nth-child(8), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(8) { animation-delay: 0.56s; }
        .gen-btn-letter:nth-child(9), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(9) { animation-delay: 0.64s; }
        .gen-btn-letter:nth-child(10), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(10) { animation-delay: 0.72s; }
        .gen-btn-letter:nth-child(11), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(11) { animation-delay: 0.8s; }
        .gen-btn-letter:nth-child(12), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(12) { animation-delay: 0.88s; }
        .gen-btn-letter:nth-child(13), .gen-btn[data-generating="true"] .gen-btn-letter:nth-child(13) { animation-delay: 0.96s; }

        .gen-btn:active {
          border: solid 1px color-mix(in oklab, color-mix(in oklab, var(--highlight) 70%, white) 70%, transparent);
          background-color: color-mix(in oklab, color-mix(in oklab, var(--highlight) 40%, black) 50.0%, transparent);
        }
        .gen-btn:active::before {
          box-shadow: 0 -8px 12px -6px color-mix(in oklab, white 67%, transparent) inset,
            0 -16px 16px -8px color-mix(in oklab, var(--highlight) 80%, transparent) inset,
            1px 1px 1px color-mix(in oklab, white 27%, transparent), 
            2px 2px 2px color-mix(in oklab, white 13%, transparent), 
            -1px -1px 1px color-mix(in oklab, black 13%, transparent),
            -2px -2px 2px color-mix(in oklab, black 7%, transparent);
        }
        .gen-btn:active::after {
          opacity: 1;
          mask-image: linear-gradient(0deg, color-mix(in oklab, white 100%, transparent), transparent);
          filter: brightness(200%);
        }
        .gen-btn:active .gen-btn-letter {
          text-shadow: 0 0 1px color-mix(in oklab, color-mix(in oklab, var(--highlight) 40%, white) 90%, transparent);
          animation: none;
        }

        .gen-btn:hover {
          border: solid 1px color-mix(in oklab, color-mix(in oklab, var(--highlight) 70%, white) 40%, transparent);
        }
        .gen-btn:hover::before {
          box-shadow: 0 -8px 8px -6px color-mix(in oklab, white 67%, transparent) inset,
            0 -16px 16px -8px color-mix(in oklab, var(--highlight) 30%, transparent) inset,
            1px 1px 1px color-mix(in oklab, white 13%, transparent), 
            2px 2px 2px color-mix(in oklab, white 7%, transparent), 
            -1px -1px 1px color-mix(in oklab, black 13%, transparent),
            -2px -2px 2px color-mix(in oklab, black 7%, transparent);
        }
        .gen-btn:hover::after {
          opacity: 1;
          mask-image: linear-gradient(0deg, color-mix(in oklab, white 100%, transparent), transparent);
        }
        .gen-btn:hover .gen-btn-svg {
          fill: color-mix(in oklab, white 100%, transparent);
          filter: drop-shadow(0 0 3px var(--highlight)) drop-shadow(0 -4px 6px color-mix(in oklab, black 60%, transparent));
          animation: none;
        }
      `}</style>

      <button
        type="button"
        className={cn('gen-btn', className)}
        data-generating={isGenerating}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onClick={(e) => {
          setIsFocused(true);
          onClick?.(e);
        }}
        {...props}
      >
        <svg
          aria-hidden="true"
          className="gen-btn-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
          ></path>
        </svg>

        <div className="gen-txt-wrapper">
          <div className="gen-txt-1">
            {'Generate'.split('').map((letter, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
              <span key={`t1-${i}`} className="gen-btn-letter">
                {letter}
              </span>
            ))}
          </div>
          <div className="gen-txt-2">
            {'Generating'.split('').map((letter, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
              <span key={`t2-${i}`} className="gen-btn-letter">
                {letter}
              </span>
            ))}
          </div>
        </div>
      </button>
    </div>
  );
}

export default GenerateButton;
