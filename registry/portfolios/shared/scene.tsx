import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Iphone17Pro } from '@/registry/ui/iphone-17-pro';
import { Photo, type PhotoInfo } from './photo';

export interface SceneProps {
  photo: PhotoInfo;
  children?: ReactNode;
  first?: boolean;
  sizes?: string;
  className?: string;
}

export function Scene({
  photo,
  children,
  first,
  sizes = '(min-width: 80rem) 64rem, 100vw',
  className,
}: SceneProps) {
  return (
    <div className={cn('relative block size-full overflow-hidden bg-muted', className)}>
      <Photo photo={photo} first={first} sizes={sizes} />
      {children ? <div className="absolute inset-0 grid place-items-center">{children}</div> : null}
    </div>
  );
}

export function Inset({ children }: { children: ReactNode }) {
  return (
    <span
      data-part="screen"
      className="block aspect-[8/5] w-[64%] overflow-hidden rounded-[1.1rem] shadow-2xl shadow-(color:--ink)/30 [&>*]:size-full [&>*]:object-cover"
    >
      {children}
    </span>
  );
}

export interface ScreenProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function Phone({ label, children, className }: ScreenProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-part="screen"
      data-tall=""
      className={cn('text-start text-foreground', className)}
    >
      <Iphone17Pro statusBar className="rounded-[17%/8.2%] shadow-2xl shadow-(color:--ink)/40">
        <div className="flex size-full flex-col overflow-hidden bg-background pt-[62px] text-[17px] leading-snug">
          {children}
        </div>
      </Iphone17Pro>
    </div>
  );
}

export interface TabsProps {
  items: [LucideIcon, string][];
  on?: number;
}

export function Tabs({ items, on = 0 }: TabsProps) {
  return (
    <div className="mt-auto shrink-0 border-border border-t bg-background px-3 pt-2.5 pb-2">
      <div className="flex">
        {items.map(([Icon, name], index) => (
          <div
            key={name}
            className={cn(
              'flex flex-1 flex-col items-center gap-1 font-medium text-[11px]',
              index === on ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            <Icon className="size-6" strokeWidth={index === on ? 2.4 : 1.8} />
            {name}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-4 h-[5px] w-36 rounded-full bg-foreground" />
    </div>
  );
}

export function Browser({
  label,
  address,
  children,
  className,
}: ScreenProps & { address: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      data-part="screen"
      className={cn('@container block text-start text-foreground', className)}
    >
      <span className="block overflow-hidden rounded-[2.4cqw] bg-background shadow-2xl shadow-(color:--ink)/30 outline-1 outline-foreground/15">
        <span className="flex items-center gap-[1.2cqw] border-border border-b px-[2.4cqw] py-[1.7cqw] text-[1.9cqw] text-muted-foreground">
          {['a', 'b', 'c'].map((dot) => (
            <span key={dot} className="size-[1.6cqw] rounded-full bg-foreground/15" />
          ))}
          <span className="mx-auto rounded-full bg-foreground/5 px-[5cqw] py-[0.5cqw]">
            {address}
          </span>
          <span className="w-[5cqw]" />
        </span>
        <span className="flex aspect-[16/10] flex-col p-[3.2cqw] text-[2.1cqw] leading-snug">
          {children}
        </span>
      </span>
    </span>
  );
}
