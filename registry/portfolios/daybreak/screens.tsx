import {
  Check,
  Lamp,
  Moon,
  Package,
  PackageCheck,
  QrCode,
  Settings2,
  Sun,
  Sunrise,
  Truck,
  User,
  VolumeX,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Browser, Phone, Tabs } from '../shared/scene';

const soft = 'text-muted-foreground';
const blue = 'bg-(--primary) text-(--primary-foreground)';
const tall = 'w-[34%]';

const large = 'font-bold text-[32px] leading-tight tracking-tight';

export function HaloScreen() {
  return (
    <Phone label="Halo: a ring set to bring the light up until 06:40" className={tall}>
      <div className="flex items-center justify-between px-5">
        <div>
          <div className={soft}>Bedroom</div>
          <div className={large}>Tomorrow</div>
        </div>
        <div className="flex h-[34px] w-[58px] items-center justify-end rounded-full bg-(--ember-via) p-[3px]">
          <span className="size-7 rounded-full bg-background" />
        </div>
      </div>
      <div className="relative mx-auto mt-7 grid size-[316px] shrink-0 place-items-center">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
          <circle
            cx="50"
            cy="50"
            r="44"
            className="fill-none stroke-foreground/10"
            strokeWidth="8"
          />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((turn) => (
            <path
              key={turn}
              d="M50 13.5v2.5"
              transform={`rotate(${turn} 50 50)`}
              className="stroke-foreground/30"
              strokeWidth=".8"
              strokeLinecap="round"
            />
          ))}
          <circle
            cx="50"
            cy="50"
            r="44"
            pathLength="100"
            strokeDasharray="34 100"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="fill-none stroke-(--ember-via)"
            strokeWidth="8"
          />
          <circle cx="87" cy="73.8" r="5.6" className="fill-foreground" />
        </svg>
        <div className="text-center">
          <div className="font-bold text-[64px] leading-none tracking-tighter">06:40</div>
          <div className={cn('mt-2', soft)}>fully bright</div>
        </div>
      </div>
      <div className="mt-6 flex justify-between px-5 text-center font-semibold text-[15px]">
        {[
          ['M', 1],
          ['T', 1],
          ['W', 1],
          ['T', 1],
          ['F', 1],
          ['S', 0],
          ['S', 0],
        ].map(([day, on], at) => (
          <span
            key={`${day}${at.toString()}`}
            className={cn(
              'grid size-11 place-items-center rounded-full',
              on ? 'bg-foreground text-background' : 'bg-foreground/5 text-muted-foreground',
            )}
          >
            {day}
          </span>
        ))}
      </div>
      <div className="mx-5 mt-6 rounded-[24px] bg-foreground/5 px-5">
        {(
          [
            [Sunrise, 'Starts to glow', '06:10'],
            [Sun, 'Warmth', 'Like a candle'],
            [VolumeX, 'Sound', 'None'],
          ] as const
        ).map(([Icon, name, value]) => (
          <div
            key={name}
            className="flex items-center gap-3.5 border-border border-b py-4 last:border-0"
          >
            <Icon className="size-[22px]" />
            <span className="flex-1 font-medium">{name}</span>
            <span className={soft}>{value}</span>
          </div>
        ))}
      </div>
      <Tabs
        items={[
          [Lamp, 'Lamp'],
          [Moon, 'Nights'],
          [Settings2, 'Settings'],
        ]}
      />
    </Phone>
  );
}

export function PostroomScreen() {
  return (
    <Phone label="Postroom: your parcel is on shelf B, second from the left" className={tall}>
      <div className="flex items-center justify-between px-5">
        <div>
          <div className={soft}>Kade 14, ground floor</div>
          <div className={large}>It is here</div>
        </div>
        <span className={cn('grid size-12 place-items-center rounded-full', blue)}>
          <Check className="size-6" strokeWidth={3} />
        </span>
      </div>
      <div className="mx-5 mt-5 rounded-[28px] bg-foreground/5 p-5">
        <div className="grid gap-3">
          {['A', 'B', 'C'].map((shelf) => (
            <div key={shelf} className="grid grid-cols-[1.2rem_1fr] items-end gap-3">
              <span className={cn('pb-2 font-semibold', soft)}>{shelf}</span>
              <span className="flex h-[74px] items-end gap-2 border-foreground/25 border-b-4 pb-px">
                {[58, 44, 62, 36].map((high, place) => (
                  <span
                    key={high}
                    className={cn(
                      'flex-1 rounded-t-[7px] bg-foreground/15',
                      shelf === 'B' && place === 1 && 'bg-(--primary)',
                    )}
                    style={{
                      height: shelf === 'B' && place === 1 ? 62 : high - shelf.charCodeAt(0) + 62,
                    }}
                  />
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="font-bold text-[21px] tracking-tight">Shelf B, second</span>
          <span className={soft}>from the left</span>
        </div>
      </div>
      <div className="flex items-baseline justify-between px-5 pt-6 pb-1">
        <span className="font-bold text-[21px] tracking-tight">Your parcels</span>
        <span className={cn('text-[15px]', soft)}>Open until 20:00</span>
      </div>
      <div className="px-5">
        {(
          [
            [Package, 'Books, from Leiden', 'Arrived 09:15', 'Ready'],
            [Truck, 'A small lamp', 'In the van, 6 stops away', 'Today'],
            [PackageCheck, 'Running shoes', 'Collected on Monday', 'Done'],
          ] as const
        ).map(([Icon, name, text, state], at) => (
          <div
            key={name}
            className="flex items-center gap-4 border-border border-b py-3.5 last:border-0"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-foreground/5">
              <Icon className="size-[22px]" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{name}</span>
              <span className={cn('block text-[15px]', soft)}>{text}</span>
            </span>
            <span
              className={cn(
                'rounded-full px-3 py-1 font-medium text-[14px]',
                at ? 'bg-foreground/5' : blue,
              )}
            >
              {state}
            </span>
          </div>
        ))}
      </div>
      <Tabs
        items={[
          [Package, 'Parcels'],
          [QrCode, 'My code'],
          [User, 'You'],
        ]}
      />
    </Phone>
  );
}

export function OvenScreen() {
  return (
    <Browser
      label="First Oven: three breads for tomorrow, and one that is sold out"
      address="firstoven.example"
      className="w-[74%]"
    >
      <span className="flex items-baseline justify-between">
        <span className="font-semibold text-[5cqw] tracking-tight">Tomorrow’s bread</span>
        <span className={soft}>Order until 18:00</span>
      </span>
      <span className="mt-[2cqw] grid flex-1 content-center">
        {[
          ['Rye, two days old', '€5.20', '8 left'],
          ['White, thick crust', '€4.60', '14 left'],
          ['Seeds and honey', '€5.80', '3 left'],
          ['Plum and walnut', '€6.10', ''],
        ].map(([bread, price, left]) => (
          <span
            key={bread}
            className={cn(
              'grid grid-cols-[2fr_1fr_auto] items-center border-border border-b py-[1.9cqw] text-[2.5cqw]',
              !left && soft,
            )}
          >
            <span className="font-medium">{bread}</span>
            <span>{price}</span>
            <span
              className={cn('rounded-full px-[2cqw] py-[0.6cqw]', left ? blue : 'bg-foreground/5')}
            >
              {left || 'The oven is full'}
            </span>
          </span>
        ))}
      </span>
    </Browser>
  );
}

export function TideScreen() {
  return (
    <Browser
      label="Tideline: the next boat leaves at 14:20, and the last one back at 18:05"
      address="tideline.example"
      className="w-[74%]"
    >
      <span className={soft}>Next boat to the island</span>
      <span className="block font-semibold text-[13cqw] leading-none tracking-tighter">14:20</span>
      <span className="mt-[1cqw] block text-[2.8cqw]">You have time for a coffee.</span>
      <span className="mt-auto grid grid-cols-4 gap-[1.6cqw]">
        {[
          ['Today', '14:20'],
          ['Then', '16:10'],
          ['Last one out', '17:30'],
          ['Last one back', '18:05'],
        ].map(([name, time], at) => (
          <span
            key={name}
            className={cn('rounded-[1.6cqw] bg-foreground/5 p-[2cqw]', at === 0 && blue)}
          >
            <span className={cn('block', at > 0 && soft)}>{name}</span>
            <span className="block font-semibold text-[3.4cqw]">{time}</span>
          </span>
        ))}
      </span>
    </Browser>
  );
}
