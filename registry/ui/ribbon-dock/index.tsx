'use client';
import { CircleUserRound, Folder, House, Layers } from 'lucide-react';
import {
  AnimatePresence,
  animate,
  motion as m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EASE_OUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { useDismiss } from '@/registry/lib/use-dismiss';
import { useHoverCapable } from '@/registry/lib/use-hover-capable';
import { clamp, filterHalfWidth, filterOvershoot, rowCenter, smooth } from './geometry';
import { styles } from './styles';
import { Surface } from './surface';

export const ribbonDockMessages = {
  dock: 'Navigation',
  filters: '{section} filters',
  home: 'Home',
  feed: 'Feed',
  recent: 'Recent',
  saved: 'Saved',
  stacks: 'Stacks',
  all: 'All',
  shared: 'Shared',
  private: 'Private',
  library: 'Library',
  images: 'Images',
  video: 'Video',
  profile: 'Profile',
  posts: 'Posts',
  likes: 'Likes',
  about: 'About',
};
export type RibbonDockItem = {
  name: string;
  options: readonly [string, string, string];
  icon?: ReactNode;
};
export type RibbonDockProps = {
  items?: readonly [RibbonDockItem, RibbonDockItem, RibbonDockItem, RibbonDockItem];
  tone?: 'primary' | 'card';
  vertical?: boolean;
  value?: RibbonDockValue;
  defaultValue?: RibbonDockValue;
  onChange?: (value: RibbonDockValue) => void;
  onSelect?: (section: string, filter: string) => void;
  labels?: Partial<typeof ribbonDockMessages>;
  className?: string;
};
type FilterIndex = 0 | 1 | 2;
export type RibbonDockValue = readonly [FilterIndex, FilterIndex, FilterIndex, FilterIndex];
const sectionIcons = [House, Layers, Folder, CircleUserRound];

const spring = (stiffness: number, damping: number) =>
  ({ type: 'spring', stiffness, damping }) as const;
const SPRING_RISE = spring(360, 27);
const SPRING_DRAIN = spring(560, 47);
const SPRING_FOOT = spring(520, 42);
const SPRING_ROW = spring(150, 19);
const SPRING_FILTER = spring(190, 26);

function useTravel(target: number, transition: ReturnType<typeof spring>, instant = false) {
  const reduced = useReducedMotion();
  const value = useMotionValue(target);
  useEffect(() => {
    if (instant || reduced) {
      value.jump(target);
      return;
    }
    const controls = animate(value, target, transition);
    return () => controls.stop();
  }, [target, instant, reduced, value, transition]);
  return value;
}

function Word({ label, column, selected }: { label: string; column: number; selected: boolean }) {
  const reduced = useReducedMotion();
  return (
    <span className="ribbon-word" data-selected={selected} aria-hidden="true">
      <AnimatePresence initial={false}>
        <m.span
          className="ribbon-line"
          key={label}
          style={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: reduced ? 'blur(0px)' : 'blur(3px)' }}
          transition={{ duration: 0.11, ease: EASE_OUT }}
        >
          <span dir="auto" style={{ transitionDelay: `${column * 24}ms` }}>
            {label}
          </span>
        </m.span>
      </AnimatePresence>
    </span>
  );
}

const sectionSlots = ['first', 'second', 'third', 'fourth'];
const slots = ['start', 'middle', 'end'];

const iconFills = [
  <path key="home" d="M3 10 12 2.5 21 10V21H15V13H9V21H3Z" />,
  <path key="stacks" d="M2 7 12 2 22 7 12 12Z" />,
  <path key="library" d="M2 5Q2 3 4 3H9L12 6H20Q22 6 22 8V19Q22 21 20 21H4Q2 21 2 19Z" />,
  <g key="profile">
    <circle cx="12" cy="10" r="4" />
    <path d="M5 19C6 13 18 13 19 19Q12 25 5 19Z" />
  </g>,
];

function Underline({ index, instant }: { index: number; instant: boolean }) {
  const selected = useTravel(index, SPRING_FILTER, instant);
  const transform = useTransform(() => `translate3d(${selected.get() * 100}%,0,0)`);
  return (
    <m.span className="ribbon-indicator" style={{ transform }}>
      <span className="ribbon-grain">
        {[-3, -2, -1, 0, 1, 2, 3].map((n) => {
          const size = 2.6 - 0.43 * Math.abs(n);
          return (
            <i
              key={n}
              style={{
                width: size,
                height: size,
                animationDelay: `${(n - 4) * 135}ms`,
              }}
            />
          );
        })}
      </span>
    </m.span>
  );
}

export function RibbonDock({
  items,
  tone = 'primary',
  vertical = false,
  value,
  defaultValue = [0, 0, 1, 0],
  onChange,
  onSelect,
  labels,
  className,
}: RibbonDockProps) {
  const t = useMessages('ribbonDock', ribbonDockMessages, labels);
  const canHover = useHoverCapable();
  const groupId = useId();
  const sections: readonly RibbonDockItem[] = items ?? [
    { name: t('home'), options: [t('feed'), t('recent'), t('saved')] },
    { name: t('stacks'), options: [t('all'), t('shared'), t('private')] },
    { name: t('library'), options: [t('all'), t('images'), t('video')] },
    { name: t('profile'), options: [t('posts'), t('likes'), t('about')] },
  ];
  const root = useRef<HTMLElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const [internal, setFilters] = useState<RibbonDockValue>(defaultValue);
  const filters = value ?? internal;
  const active = preview ?? pinned;
  const index = active ?? last;
  const section = sections[index]!;
  const filter = filters[index]!;
  const open = active !== null;
  const rise = useTravel(open ? 1 : 0, open ? SPRING_RISE : SPRING_DRAIN);
  const target = vertical ? 125 + 250 * index : 185 + 210 * index;
  const center = useTravel(target, SPRING_FOOT, rise.get() < 0.02);
  const lag = useTravel(target, SPRING_ROW, rise.get() < 0.02);
  const row = useTravel(rowCenter(target, vertical), SPRING_ROW, rise.get() < 0.02);
  const optionClip = useTransform(() => {
    const lift = clamp(rise.get()) ** 2;
    if (lift === 1) return 'none';
    const inset = (1 - smooth((lift - 0.32) / 0.68)) * 68;
    return `inset(${(1 - lift) * 155}% ${inset}% 0 round 100px)`;
  });
  const bubble = useTransform(
    () =>
      `translate(${(rowCenter(row.get(), vertical) - filterHalfWidth(vertical)) / 10}cqw, ${-filterOvershoot(rise.get(), vertical) / 10}cqw)`,
  );
  const reveal = useTransform(() => smooth((rise.get() - 0.5) / 0.3));
  const [unfolded, setUnfolded] = useState(false);
  useMotionValueEvent(rise, 'change', (value) => {
    const ready = value >= 0.6;
    if (ready !== unfolded) setUnfolded(ready);
  });
  const previewWithMouse = (pointerType: string, sectionIndex: number | null) => {
    if (canHover && pointerType === 'mouse' && !options.current?.querySelector(':focus-visible'))
      show(sectionIndex);
  };
  const show = (i: number | null) => {
    setPreview(i);
    if (i !== null) setLast(i);
    else if (pinned !== null) setLast(pinned);
  };
  const close = () => {
    setPinned(null);
    setPreview(null);
  };
  useDismiss(
    open,
    (reason) => {
      if (reason === 'escape' && root.current?.contains(document.activeElement)) {
        root.current.querySelectorAll('button')[index]?.focus();
      }
      close();
    },
    root,
    { focusOutside: true },
  );
  const choose = (i: number, filter = filters[i]!) => {
    setPinned(i);
    setLast(i);
    setPreview(null);
    if (filter !== filters[i]) {
      const next: [FilterIndex, FilterIndex, FilterIndex, FilterIndex] = [...filters];
      next[i] = filter;
      if (value === undefined) setFilters(next);
      onChange?.(next);
    }
    const chosen = sections[i]!;
    onSelect?.(chosen.name, chosen.options[filter]);
  };

  return (
    <div
      className={cn(
        'pointer-events-none relative w-full max-w-[340px] [container-type:inline-size]',
        vertical && 'aspect-square max-w-[340px] grid place-items-center',
        className,
      )}
    >
      <style>{styles}</style>
      <nav
        ref={root}
        className="ribbon-dock relative select-none"
        data-tone={tone}
        data-vertical={vertical}
        data-open={active !== null}
        aria-label={t('dock')}
        onPointerLeave={(e) => previewWithMouse(e.pointerType, null)}
        onBlur={(e) => {
          if (document.activeElement === e.target) return;
          if (!e.currentTarget.contains(e.relatedTarget)) show(null);
        }}
      >
        <Surface vertical={vertical} center={center} lag={lag} row={row} rise={rise} />
        <div className="ribbon-bar absolute inset-x-0 bottom-0">
          {sections.map(({ name, icon }, i) => {
            const SectionIcon = sectionIcons[i]!;
            return (
              <button
                type="button"
                key={sectionSlots[i]}
                aria-label={name}
                aria-controls={groupId}
                aria-expanded={i === active}
                data-open={i === active}
                className="absolute top-0 flex h-full items-center"
                style={{
                  transform: `translateX(${vertical || active === null ? 25 * i : 21 * i + (i > active ? 16 : 0)}cqw)`,
                  width: vertical || active === null ? '25%' : i === active ? '37%' : '21%',
                }}
                onPointerEnter={(e) => previewWithMouse(e.pointerType, i)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) show(i);
                }}
                onClick={(e) => {
                  if (pinned === i && e.detail) return close();
                  if (e.detail !== 0) return choose(i);
                  flushSync(() => choose(i));
                  options.current?.querySelectorAll('button')[filters[i]!]?.focus();
                }}
              >
                <span className="ribbon-icon" aria-hidden="true">
                  {icon ?? (
                    <>
                      <SectionIcon strokeWidth={1.75} />
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="ribbon-fill"
                        fill="currentColor"
                      >
                        {iconFills[i]}
                      </svg>
                    </>
                  )}
                </span>
                <span className="ribbon-name" aria-hidden="true" dir="auto">
                  {name}
                </span>
              </button>
            );
          })}
        </div>
        <m.div
          className="ribbon-bubble absolute top-0"
          role="group"
          id={groupId}
          aria-label={t('filters', { section: section.name })}
          inert={active === null}
          style={{ transform: bubble, opacity: reveal }}
        >
          <m.div
            className="ribbon-paint pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{ clipPath: optionClip }}
          >
            <div
              data-ready={open && unfolded}
              className="ribbon-options relative grid h-full grid-cols-3 items-center"
            >
              {section.options.map((option, i) => (
                <Word key={slots[i]} label={option} column={i} selected={filter === i} />
              ))}
              <Underline index={filter} instant={rise.get() < 0.02} />
            </div>
          </m.div>
          <div ref={options} className="ribbon-options relative grid h-full grid-cols-3">
            {section.options.map((option, i) => (
              <button
                type="button"
                key={slots[i]}
                aria-label={option}
                className="relative rounded-full"
                aria-pressed={filter === i}
                onClick={() => choose(index, i as FilterIndex)}
              />
            ))}
          </div>
        </m.div>
      </nav>
    </div>
  );
}
