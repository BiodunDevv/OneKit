'use client';

import { type HTMLAttributes, type ReactNode, useEffect, useId, useRef } from 'react';
import { titanium } from '@/lib/device-colors';
import { cn } from '@/lib/utils';
import { Iphone17ProStatusBar } from '@/registry/ui/iphone-status-bar';

const device = { width: 436, height: 904 };
const screen = { x: 17, y: 15, width: 402, height: 874 };
const bleed = 2;

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

function roundedRect(x: number, y: number, width: number, height: number, radius: number) {
  const right = x + width;
  const bottom = y + height;
  const at = (ratio: number) => ratio * radius;
  const [a, b, c, d] = [at(1.5287), at(1.0885), at(0.8684), at(0.6315)];
  const [e, f, g] = [at(0.3728), at(0.1691), at(0.0749)];

  return [
    `M${x + a} ${y}H${right - a}`,
    `C${right - b} ${y} ${right - c} ${y} ${right - d} ${y + g}`,
    `C${right - e} ${y + f} ${right - f} ${y + e} ${right - g} ${y + d}`,
    `C${right} ${y + c} ${right} ${y + b} ${right} ${y + a}V${bottom - a}`,
    `C${right} ${bottom - b} ${right} ${bottom - c} ${right - g} ${bottom - d}`,
    `C${right - f} ${bottom - e} ${right - e} ${bottom - f} ${right - d} ${bottom - g}`,
    `C${right - c} ${bottom} ${right - b} ${bottom} ${right - a} ${bottom}H${x + a}`,
    `C${x + b} ${bottom} ${x + c} ${bottom} ${x + d} ${bottom - g}`,
    `C${x + e} ${bottom - f} ${x + f} ${bottom - e} ${x + g} ${bottom - d}`,
    `C${x} ${bottom - c} ${x} ${bottom - b} ${x} ${bottom - a}V${y + a}`,
    `C${x} ${y + b} ${x} ${y + c} ${x + g} ${y + d}`,
    `C${x + f} ${y + e} ${x + e} ${y + f} ${x + d} ${y + g}`,
    `C${x + c} ${y} ${x + b} ${y} ${x + a} ${y}Z`,
  ].join('');
}

const screenPath = roundedRect(screen.x, screen.y, screen.width, screen.height, 62);
const rimPath = roundedRect(2.5, 1.5, 431, 901, 76) + roundedRect(11, 10, 414, 884, 67.5);
const bezelPath = roundedRect(7, 6, 422, 892, 71.5);

const box = (inset: number) => ({
  left: percent(screen.x - inset, device.width),
  top: percent(screen.y - inset, device.height),
  width: percent(screen.width + inset * 2, device.width),
  height: percent(screen.height + inset * 2, device.height),
});

export interface Iphone17ProProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  videoSrc?: string;
  autoPlay?: boolean;
  statusBar?: boolean;
  /** Frame finish. Any CSS colour. */
  color?: string;
  children?: ReactNode;
}

type VideoProps = { src: string; poster?: string; label?: string; autoPlay: boolean };

function ScreenVideo({ src, poster, label, autoPlay }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !autoPlay) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      video.controls = motion.matches;
      if (!visible || motion.matches) {
        video.pause();
        return;
      }
      video.play().catch(() => {
        if (visible) video.controls = true;
      });
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries.at(-1)?.isIntersecting ?? false;
      sync();
    });
    observer.observe(video);
    motion.addEventListener('change', sync);
    return () => {
      visible = false;
      observer.disconnect();
      motion.removeEventListener('change', sync);
      video.pause();
    };
  }, [autoPlay]);

  return (
    <video
      ref={ref}
      aria-label={label}
      className="absolute inset-0 block size-full object-cover"
      src={src}
      poster={poster}
      preload="metadata"
      controls={!autoPlay}
      loop
      muted
      playsInline
    />
  );
}

export function Iphone17Pro({
  src,
  videoSrc,
  autoPlay = true,
  statusBar = false,
  color,
  children,
  className,
  style,
  'aria-label': label,
  ...props
}: Iphone17ProProps) {
  const id = useId();
  // A finish tints the metal and keeps its light and shade.
  const tint = (base: string) => (color ? `color-mix(in oklab, ${color} 72%, ${base})` : base);

  return (
    <div
      className={cn('relative isolate inline-block w-full align-middle', className)}
      style={{ aspectRatio: `${device.width} / ${device.height}`, ...style }}
      {...(label && !videoSrc ? { role: 'img', 'aria-label': label } : {})}
      {...props}
    >
      <div
        className="absolute overflow-hidden bg-muted"
        style={{
          ...box(bleed),
          borderRadius: `${percent(60, screen.width + bleed * 2)} / ${percent(60, screen.height + bleed * 2)}`,
        }}
      >
        {videoSrc ? (
          <ScreenVideo src={videoSrc} poster={src} label={label} autoPlay={autoPlay} />
        ) : src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            className="absolute inset-0 block size-full max-w-none object-cover object-top"
          />
        ) : null}
      </div>

      {(children != null || statusBar) && (
        <div className="pointer-events-none absolute [container-type:size]" style={box(0)}>
          <div
            className="pointer-events-auto absolute top-0 left-0 origin-top-left overflow-hidden"
            style={{
              width: screen.width,
              height: screen.height,
              borderRadius: 60,
              transform: `scale(tan(atan2(100cqw, ${screen.width}px)))`,
            }}
          >
            {children}
            {statusBar ? (
              <div className="pointer-events-none absolute inset-x-0 top-0">
                <Iphone17ProStatusBar />
              </div>
            ) : null}
          </div>
        </div>
      )}

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block size-full"
        viewBox={`0 0 ${device.width} ${device.height}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`${id}-rim`} x2="0" y2="1">
            {titanium.rim.map(([at, stop]) => (
              <stop key={at} offset={at} style={{ stopColor: tint(stop) }} />
            ))}
          </linearGradient>
          <linearGradient id={`${id}-key`}>
            {titanium.key.map(([at, stop]) => (
              <stop key={at} offset={at} style={{ stopColor: tint(stop) }} />
            ))}
          </linearGradient>
        </defs>
        <g fill={`url(#${id}-key)`} stroke={tint(titanium.keyEdge)} strokeWidth=".6">
          <rect x=".5" y="164" width="5" height="33" rx="1.5" />
          <rect x=".5" y="231" width="5" height="64" rx="1.5" />
          <rect x=".5" y="312" width="5" height="64" rx="1.5" />
          <rect x="430.5" y="262" width="5" height="104" rx="1.5" />
        </g>
        <path
          d={rimPath}
          fill={`url(#${id}-rim)`}
          fillRule="evenodd"
          stroke={tint(titanium.rimEdge)}
          strokeWidth=".8"
        />
        <path
          d="M2.5 92h6M427.5 92h6M2.5 812h6M427.5 812h6"
          stroke={titanium.antenna}
          strokeWidth="4"
          strokeOpacity=".7"
        />
        <path d={bezelPath + screenPath} fill={titanium.bezel} fillRule="evenodd" />
        <path d={bezelPath} stroke={titanium.bezelEdge} strokeWidth="1.5" />
        <rect x="189" y="8" width="58" height="2" rx="1" fill={titanium.speaker} />
        <rect x="155" y="29" width="126" height="37" rx="18.5" fill={titanium.island} />
        <circle cx="262" cy="47.5" r="7" fill={titanium.lens} />
        <circle cx="262" cy="47.5" r="4" fill={titanium.iris} />
        <circle cx="260.6" cy="46" r="1.4" fill={titanium.glint} />
      </svg>
    </div>
  );
}
