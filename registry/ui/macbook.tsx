import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface MacBookProps {
  /** Screenshot that fills the screen. */
  src?: string;
  /** What the screenshot shows. */
  alt?: string;
  /** Live content, laid over the screen. */
  children?: ReactNode;
  /** Body finish. Any CSS colour. */
  color?: string;
  className?: string;
}

export function MacBook({
  src,
  alt = '',
  children,
  color = 'var(--input)',
  className,
}: MacBookProps) {
  const light = `color-mix(in oklab, ${color} 70%, white)`;
  const dark = `color-mix(in oklab, ${color} 75%, black)`;
  return (
    <div className={cn('@container relative w-full max-w-2xl', className)}>
      <div
        className="mx-auto w-[84%] rounded-t-[2.4cqw] p-[0.35cqw] shadow-2xl"
        style={{ background: `linear-gradient(${light}, ${color} 30%, ${dark})` }}
      >
        <div className="dark rounded-t-[2.1cqw] bg-background p-[1.1cqw] pb-[1.6cqw]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6cqw] bg-card">
            {src ? (
              <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />
            ) : null}
            <div className="relative size-full overflow-hidden">{children}</div>
            <span
              aria-hidden="true"
              className="-translate-x-1/2 absolute top-0 left-1/2 flex h-[1.8cqw] w-[11cqw] items-center justify-center rounded-b-[0.9cqw] bg-background"
            >
              <span className="size-[0.7cqw] rounded-full bg-muted" />
            </span>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative h-[2.6cqw] rounded-t-[0.4cqw] rounded-b-[2.4cqw] shadow-xl"
        style={{ background: `linear-gradient(${light}, ${color} 45%, ${dark})` }}
      >
        <span
          className="-translate-x-1/2 absolute top-0 left-1/2 h-[0.9cqw] w-[14cqw] rounded-b-[0.9cqw]"
          style={{ background: dark }}
        />
      </div>
    </div>
  );
}
