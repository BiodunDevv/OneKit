'use client';

import { ArrowUpRight, WalletMinimal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { useHoverCapable } from '@/registry/lib/use-hover-capable';
import { cn } from '@/registry/lib/utils';

export const cardPocketMessages = {
  wallet: 'Wallet',
  balance: 'Balance',
  card: '{title}, ending in {digits}',
};

const tones = {
  card: 'border bg-card text-card-foreground',
  primary: 'bg-primary text-primary-foreground',
  ember: 'bg-ember-via text-ember-foreground',
  info: 'bg-info text-info-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
};

export interface PocketCard {
  id: string;
  title: string;
  digits: string;
  balance: string;
  tone?: keyof typeof tones;
}

export interface CardPocketProps {
  cards: readonly PocketCard[];
  onSelect?: (card: PocketCard) => void;
  labels?: Partial<typeof cardPocketMessages>;
  className?: string;
}

const pocket =
  'M0 21Q0 0 21 0H107C120 0 123 22 140 22S160 0 173 0H259Q280 0 280 21V119Q280 140 259 140H21Q0 140 0 119Z';
const seam = 'M10 15V117Q10 130 23 130H257Q270 130 270 117V15';

export function CardPocket({ cards, onSelect, labels, className }: CardPocketProps) {
  const t = useMessages('cardPocket', cardPocketMessages, labels);
  const [picked, setPicked] = useState<string | null>(null);
  const [engaged, setEngaged] = useState(false);
  const [pointed, setPointed] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const box = useRef<HTMLElement>(null);
  const hover = useHoverCapable();
  const still = Boolean(useReducedMotion());
  const shown = cards.slice(0, 4);
  const open = !hover || engaged || focused;
  const chosen = shown.findIndex((card) => card.id === picked);
  const transition = still
    ? { duration: 0 }
    : { type: 'spring' as const, duration: 0.5, bounce: 0.12 };

  useEffect(() => {
    if (picked === null) return;
    const away = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setPicked(null);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [picked]);

  return (
    <section
      ref={box}
      data-slot="card-pocket"
      aria-label={t('wallet')}
      className={cn('relative h-72 w-full max-w-72 overflow-hidden rounded-b-2xl', className)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setFocused(false);
        setPicked(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setPicked(null);
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setEngaged(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch') return;
        setEngaged(false);
        setPointed(null);
        setPicked(null);
      }}
    >
      {shown.map((card, i) => {
        const selected = chosen === i;
        const depth = shown.length - 1 - i;
        const rest = open ? 96 - depth * 32 : 134 - depth * 25;
        const y = selected ? 0 : chosen >= 0 && i > chosen ? 134 + (i - chosen) * 3 : rest;
        return (
          <motion.button
            key={card.id}
            type="button"
            aria-expanded={selected}
            initial={false}
            animate={{ y: pointed === card.id && !selected ? y - 6 : y }}
            transition={transition}
            className={cn(
              'absolute inset-x-3 top-4 h-36 cursor-pointer overflow-hidden rounded-xl will-change-transform border border-foreground/10 px-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
              tones[card.tone ?? 'primary'],
            )}
            style={{ zIndex: i + 1 }}
            onClick={() => {
              if (!selected) return setPicked(card.id);
              onSelect?.(card);
              setPicked(null);
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setPointed(card.id);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) setPicked(card.id);
            }}
          >
            <span className="sr-only">{t('card', { title: card.title, digits: card.digits })}</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-3 top-1.5 flex justify-between gap-2 text-xs"
            >
              <span>{card.title}</span>
              <span className="font-mono">•••• {card.digits}</span>
            </span>
            <span
              aria-hidden={!selected}
              className={cn(
                'absolute inset-x-3 bottom-4 block transition-opacity duration-300 motion-reduce:transition-none',
                selected ? 'opacity-100' : 'opacity-0',
              )}
            >
              <span className="block text-xs">{t('balance')}</span>
              <span className="flex items-end justify-between gap-1">
                <span className="font-semibold text-2xl tabular-nums tracking-tight">
                  {card.balance}
                </span>
                {onSelect ? <ArrowUpRight aria-hidden="true" className="size-4" /> : null}
              </span>
            </span>
          </motion.button>
        );
      })}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-35 transform-gpu text-foreground"
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full drop-shadow-lg"
          preserveAspectRatio="none"
          viewBox="0 0 280 140"
        >
          <path d={pocket} fill="currentColor" />
          <path
            d={seam}
            fill="none"
            stroke="var(--background)"
            strokeOpacity=".5"
            strokeDasharray="3.3 2.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-background text-xs">
          <WalletMinimal className="size-4" />
          {t('wallet')}
        </span>
      </div>
    </section>
  );
}
