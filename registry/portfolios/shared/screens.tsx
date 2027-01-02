import { Check, ChevronLeft, type LucideIcon, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Photo } from './photo';
import { Phone, Tabs } from './scene';

const main = 'bg-(--primary) text-(--primary-foreground)';
const soft = 'text-muted-foreground';
const quiet = 'bg-foreground/5';

export interface AppProps {
  title: string;
  small?: string;
  back?: string;
  label?: string;
  tabs?: [LucideIcon, string][];
  on?: number;
  action?: string;
  second?: string;
  photo?: string;
  children?: ReactNode;
}

export function App({
  title,
  small,
  back,
  label,
  tabs,
  on,
  action,
  second,
  photo,
  children,
}: AppProps) {
  return (
    <Phone label={label ?? (small ? `${title}. ${small}` : title)} className="w-full">
      {photo ? (
        <div className="relative -mt-[62px] h-[400px] shrink-0 bg-muted">
          <Photo photo={{ src: photo, about: '' }} sizes="20rem" />
        </div>
      ) : null}
      {back ? (
        <div className={cn('flex items-center gap-1 px-4 pt-1 pb-3', photo && 'hidden')}>
          <ChevronLeft className="size-6" />
          {back}
        </div>
      ) : null}
      <div className={cn('px-5', photo && 'pt-5')}>
        {small ? <div className={soft}>{small}</div> : null}
        <div className="text-balance font-bold text-[32px] leading-[1.1] tracking-tight">
          {title}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-5 pt-5">{children}</div>
      {action ? (
        <div className="grid shrink-0 gap-2.5 bg-background px-5 pt-3 pb-3">
          <div
            className={cn(
              'grid h-[62px] place-items-center rounded-[22px] font-semibold text-[19px]',
              main,
            )}
          >
            {action}
          </div>
          {second ? <div className="py-1.5 text-center font-medium">{second}</div> : null}
        </div>
      ) : null}
      {tabs ? (
        <Tabs items={tabs} on={on} />
      ) : (
        <div className="mx-auto mt-auto mb-2 h-[5px] w-36 shrink-0 rounded-full bg-foreground" />
      )}
    </Phone>
  );
}

export interface DeskProps {
  name: string;
  label: string;
  address?: string;
  nav: string[];
  on?: number;
  top?: boolean;
  title: string;
  small?: string;
  action?: string;
  children: ReactNode;
}

const size = { width: 1280, height: 800 };

export function Desk({
  name,
  label,
  address,
  nav,
  on = 0,
  top,
  title,
  small,
  action,
  children,
}: DeskProps) {
  const links = nav.map((item, index) => (
    <div
      key={item}
      className={cn(
        'rounded-[12px] px-4 py-2.5',
        index === on ? 'bg-foreground/8 font-semibold' : soft,
      )}
    >
      {item}
    </div>
  ));
  return (
    <div
      role="img"
      aria-label={label}
      data-part="screen"
      className="relative aspect-[16/10] w-full overflow-hidden bg-background text-start text-foreground [container-type:size]"
    >
      <div
        className="absolute top-0 left-0 flex origin-top-left flex-col text-[17px] leading-snug"
        style={{ ...size, transform: `scale(tan(atan2(100cqw, ${size.width}px)))` }}
      >
        {address ? (
          <div
            className={cn(
              'flex h-12 shrink-0 items-center gap-2 border-border border-b px-5 text-[14px]',
              soft,
            )}
          >
            {['a', 'b', 'c'].map((dot) => (
              <span key={dot} className="size-3 rounded-full bg-foreground/15" />
            ))}
            <span className={cn('mx-auto rounded-full px-24 py-1', quiet)}>{address}</span>
            <span className="w-13" />
          </div>
        ) : null}
        {top ? (
          <div className="flex shrink-0 items-center gap-2 border-border border-b px-9 py-4">
            <span className="me-8 font-bold text-[21px] tracking-tight">{name}</span>
            {links}
          </div>
        ) : null}
        <div className="flex min-h-0 flex-1">
          {top ? null : (
            <div className="flex w-60 shrink-0 flex-col gap-1 border-border border-e px-5 pt-9">
              <span className="px-4 pb-6 font-bold text-[22px] tracking-tight">{name}</span>
              {links}
            </div>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-7 p-9">
            <div className="flex shrink-0 items-end justify-between gap-8">
              <div>
                {small ? <div className={cn('mb-1', soft)}>{small}</div> : null}
                <div className="font-bold text-[40px] leading-none tracking-[-0.035em]">
                  {title}
                </div>
              </div>
              {action ? (
                <div className={cn('rounded-[16px] px-7 py-3.5 font-semibold', main)}>{action}</div>
              ) : null}
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Cols({ sizes, children }: { sizes: string; children: ReactNode }) {
  return (
    <div className="grid min-h-0 flex-1 gap-6" style={{ gridTemplateColumns: sizes }}>
      {children}
    </div>
  );
}

export function Box({
  title,
  children,
  strong,
}: {
  title?: string;
  children: ReactNode;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex min-h-0 min-w-0 flex-col gap-4 overflow-hidden rounded-[24px] p-6',
        strong ? cn(main, '[&_.text-muted-foreground]:text-current') : quiet,
      )}
    >
      {title ? <div className="font-semibold text-[20px] tracking-tight">{title}</div> : null}
      {children}
    </div>
  );
}

export function Card({
  title,
  text,
  small,
  end,
  icon: Icon,
  strong,
}: {
  title: string;
  text?: string;
  small?: string;
  end?: string;
  icon?: LucideIcon;
  strong?: boolean;
}) {
  return (
    <div className={cn('shrink-0 rounded-[24px] p-5', strong ? main : quiet)}>
      {small || end || Icon ? (
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className={strong ? undefined : soft}>{small}</span>
          {end ? <span className="font-medium">{end}</span> : null}
          {Icon ? <Icon className="size-6" /> : null}
        </div>
      ) : null}
      <div className="text-balance font-bold text-[24px] leading-tight tracking-tight">{title}</div>
      {text ? <div className={cn('mt-1.5', !strong && soft)}>{text}</div> : null}
    </div>
  );
}

export type Row = [lead: string, text: string, end?: string];

export function Rows({
  items,
  on,
  done = 0,
  icon: Icon,
}: {
  items: Row[];
  on?: number;
  done?: number;
  icon?: LucideIcon;
}) {
  return (
    <div>
      {items.map(([lead, text, end], index) => (
        <div
          key={`${lead}${text}`}
          className={cn(
            'flex items-center gap-4 border-border border-b py-[15px] last:border-0',
            index === on && cn('-mx-3 rounded-[16px] border-transparent px-3', main),
          )}
        >
          {done || Icon ? (
            <span
              className={cn(
                'grid size-9 shrink-0 place-items-center rounded-full',
                index < done ? main : 'bg-foreground/8',
              )}
            >
              {index < done ? (
                <Check className="size-5" strokeWidth={3} />
              ) : Icon ? (
                <Icon className="size-5" />
              ) : null}
            </span>
          ) : null}
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{lead}</span>
            {text ? (
              <span className={cn('block text-[15px]', index !== on && soft)}>{text}</span>
            ) : null}
          </span>
          {end ? (
            <span className={cn('shrink-0 text-[15px]', index !== on && soft)}>{end}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function Table({ head, rows, on }: { head: string[]; rows: string[][]; on?: number }) {
  const columns = { gridTemplateColumns: `1.7fr repeat(${head.length - 1}, 1fr)` };
  return (
    <div>
      <div
        className={cn('grid gap-4 border-border border-b px-4 pb-3 text-[15px]', soft)}
        style={columns}
      >
        {head.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      {rows.map((row, index) => (
        <div
          key={row.join()}
          className={cn(
            'grid items-center gap-4 border-border border-b px-4 py-[17px]',
            index === on && cn('rounded-[14px] border-transparent', main),
          )}
          style={columns}
        >
          {row.map((cell, place) => (
            <span key={head[place]} className={place ? undefined : 'font-semibold'}>
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Tiles({
  items,
  on = [],
  columns = 3,
  tall,
}: {
  items: [title: string, text?: string][];
  on?: number[];
  columns?: number;
  tall?: boolean;
}) {
  return (
    <div
      className={cn('grid gap-3', tall && 'min-h-0 flex-1')}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map(([title, text], index) => (
        <div
          key={`${title}${text}`}
          className={cn(
            'flex min-h-[74px] flex-col justify-between gap-2 rounded-[18px] p-4',
            on.includes(index) ? main : quiet,
          )}
        >
          <span className="font-semibold">{title}</span>
          {text ? (
            <span className={cn('text-[15px]', !on.includes(index) && soft)}>{text}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function Chips({ items, on = 0 }: { items: string[]; on?: number }) {
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={item}
          className={cn('rounded-full px-4 py-2 font-medium', index === on ? main : quiet)}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function Big({ value, text }: { value: string; text?: string }) {
  return (
    <div className="shrink-0">
      <div className="font-bold text-[84px] leading-[0.95] tracking-[-0.06em]">{value}</div>
      {text ? <div className={cn('mt-2 text-[19px]', soft)}>{text}</div> : null}
    </div>
  );
}

export function Bars({
  items,
  on = [],
  tall,
}: {
  items: [name: string, part: number][];
  on?: number[];
  tall?: boolean;
}) {
  return (
    <div className={cn('flex items-end gap-2.5', tall ? 'min-h-0 flex-1' : 'h-[190px] shrink-0')}>
      {items.map(([name, part], index) => (
        <div key={name} className="flex h-full flex-1 flex-col justify-end gap-2 text-center">
          <div
            className={cn('rounded-[10px]', on.includes(index) ? main : 'bg-foreground/12')}
            style={{ height: `${part}%` }}
          />
          <span className={cn('text-[14px]', soft)}>{name}</span>
        </div>
      ))}
    </div>
  );
}

export function Talk({ items }: { items: [who: 'me' | 'them', text: string][] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map(([who, text]) => (
        <div
          key={text}
          className={cn(
            'max-w-[84%] rounded-[22px] px-4.5 py-3',
            who === 'me'
              ? cn('ms-auto rounded-ee-[6px]', main)
              : 'rounded-es-[6px] bg-foreground/8',
          )}
        >
          {text}
        </div>
      ))}
    </div>
  );
}

export function Steps({ items, done }: { items: Row[]; done: number }) {
  return (
    <div>
      {items.map(([lead, text, end], index) => (
        <div key={lead} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span
              className={cn(
                'mt-1 grid size-6 shrink-0 place-items-center rounded-full',
                index < done ? main : 'border-2 border-foreground/25',
              )}
            >
              {index < done ? <Check className="size-4" strokeWidth={3} /> : null}
            </span>
            {index < items.length - 1 ? (
              <span
                className={cn('w-0.5 flex-1', index < done - 1 ? 'bg-(--primary)' : 'bg-border')}
              />
            ) : null}
          </div>
          <div className="flex-1 pb-6">
            <div className="flex justify-between gap-3">
              <span className="font-semibold">{lead}</span>
              {end ? <span className={cn('text-[15px]', soft)}>{end}</span> : null}
            </div>
            <div className={soft}>{text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Fields({ items }: { items: [name: string, value: string][] }) {
  return (
    <div className="grid gap-3">
      {items.map(([name, value]) => (
        <div key={name} className={cn('rounded-[18px] px-4.5 py-3', quiet)}>
          <div className={cn('text-[14px]', soft)}>{name}</div>
          <div className="font-medium text-[19px]">{value}</div>
        </div>
      ))}
    </div>
  );
}

export function Tip({ children, icon: Icon }: { children: ReactNode; icon?: LucideIcon }) {
  return (
    <div className="flex shrink-0 gap-3 rounded-[18px] border border-border p-4">
      {Icon ? <Icon className="mt-0.5 size-5 shrink-0" /> : null}
      <span>{children}</span>
    </div>
  );
}

export function Words({ text, large }: { text: string[]; large?: boolean }) {
  return (
    <div className={cn('grid gap-4', large ? 'text-[23px] leading-normal' : 'text-[18px]')}>
      {text.map((line) => (
        <p key={line}>
          {line.split('*').map((part, index) =>
            index % 2 ? (
              <mark key={part} className={cn('rounded-[6px] px-1.5 py-0.5', main)}>
                {part}
              </mark>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </div>
  );
}

export function Term({ lines, on }: { lines: string[]; on?: number }) {
  return (
    <div className="min-h-0 flex-1 overflow-hidden rounded-[20px] bg-foreground p-5 font-mono text-[15px] text-background leading-[1.9]">
      {lines.map((line, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: two lines can be the same
          key={index}
          className={cn('whitespace-pre', index === on && cn('-mx-2 rounded-[8px] px-2', main))}
        >
          {line || ' '}
        </div>
      ))}
    </div>
  );
}

export function Dial({ part, value, text }: { part: number; value: string; text: string }) {
  const round = 2 * Math.PI * 130;
  return (
    <div className="relative mx-auto grid size-[310px] shrink-0 place-items-center text-center">
      <svg
        viewBox="0 0 310 310"
        aria-hidden="true"
        className="absolute inset-0 -rotate-90 fill-none"
      >
        <circle cx="155" cy="155" r="130" strokeWidth="26" className="stroke-foreground/8" />
        <circle
          cx="155"
          cy="155"
          r="130"
          strokeWidth="26"
          strokeLinecap="round"
          strokeDasharray={`${round * part} ${round}`}
          className="stroke-(--primary)"
        />
      </svg>
      <div>
        <div className="font-bold text-[58px] leading-none tracking-[-0.05em]">{value}</div>
        <div className={cn('mt-2', soft)}>{text}</div>
      </div>
    </div>
  );
}

const lines = [
  'M-20 300C90 280 120 190 220 196S340 290 430 232 520 90 640 70',
  'M-10 70C80 130 150 40 240 90S380 250 470 190 560 330 640 280',
  'M60 380C90 290 40 210 130 150S300 200 350 110 480 60 500-20',
];

export function Route({ way = 0, pin, tall }: { way?: 0 | 1 | 2; pin?: string; tall?: boolean }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[24px]',
        quiet,
        tall ? 'min-h-0 flex-1' : 'h-[250px] shrink-0',
      )}
    >
      <svg
        viewBox="0 0 600 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 size-full fill-none"
      >
        <path
          d="M-10 250 610 150M120-10 190 370M420-10 370 370M-10 110 610 320"
          className="stroke-foreground/8"
          strokeWidth="18"
        />
        <path d={lines[way]} className="stroke-(--primary)" strokeWidth="8" strokeLinecap="round" />
      </svg>
      {pin ? (
        <span
          className={cn(
            'absolute start-1/2 top-[42%] flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 font-semibold',
            main,
          )}
        >
          <MapPin className="size-5" />
          {pin}
        </span>
      ) : null}
    </div>
  );
}

export function Shot({
  src,
  tall,
  className,
}: {
  src: string;
  tall?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative min-h-0 overflow-hidden rounded-[20px] bg-muted',
        tall ? 'flex-1' : 'h-[200px] shrink-0',
        className,
      )}
    >
      <Photo photo={{ src, about: '' }} sizes="24rem" className="absolute inset-0" />
    </div>
  );
}

export function Shots({
  items,
  columns = 2,
  on,
}: {
  items: string[];
  columns?: number;
  on?: number;
}) {
  return (
    <div
      className="grid min-h-0 flex-1 auto-rows-fr gap-2.5"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((src, index) => (
        <div
          key={src}
          className={cn(
            'relative overflow-hidden rounded-[14px] bg-muted',
            index === on && 'outline-4 outline-(--primary) outline-offset-[-4px]',
          )}
        >
          <Photo photo={{ src, about: '' }} sizes="20rem" className="absolute inset-0" />
        </div>
      ))}
    </div>
  );
}

export function Week({
  days,
  items,
}: {
  days: string[];
  items: [day: number, from: number, length: number, text: string, strong?: boolean][];
}) {
  return (
    <div
      className="grid min-h-0 flex-1 gap-x-3"
      style={{
        gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
        gridTemplateRows: 'auto repeat(8, minmax(0, 1fr))',
      }}
    >
      {days.map((day, index) => (
        <span
          key={day}
          className={cn('border-border border-b pb-3', soft)}
          style={{ gridColumn: index + 1, gridRow: 1 }}
        >
          {day}
        </span>
      ))}
      {items.map(([day, from, length, text, strong]) => (
        <span
          key={`${day}-${from}`}
          className={cn('mt-3 rounded-[14px] p-3 font-medium', strong ? main : 'bg-foreground/8')}
          style={{ gridColumn: day + 1, gridRow: `${from + 2} / span ${length}` }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}
