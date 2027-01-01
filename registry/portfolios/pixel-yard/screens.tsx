import {
  Bus,
  CalendarDays,
  CloudRain,
  MapPin,
  MessageSquareText,
  Minus,
  PhoneCall,
  Plus,
  Route,
  Search,
  Star,
  Stethoscope,
  Ticket,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Browser, Phone, Tabs } from '../shared/scene';

const soft = 'text-muted-foreground';
const blue = 'bg-(--primary) text-(--primary-foreground)';

const large = 'font-bold text-[32px] leading-tight tracking-tight';

export function NextStopScreen() {
  return (
    <Phone label="Next Stop: a map with the 42 bus three minutes away" className="w-[30%]">
      <div className="relative -mt-[62px] h-[410px] shrink-0 bg-foreground/5">
        <svg viewBox="0 0 402 410" aria-hidden="true" className="size-full">
          <path d="M300-10c-20 70 40 110 20 180s40 120 100 130V-10z" className="fill-(--info)/35" />
          <g className="fill-none stroke-background" strokeWidth="9">
            <path d="M-10 110 300 70M-10 210 320 180M-10 320 420 350M70-10 110 420M190-10 210 420M-10 20 420 420" />
          </g>
          <path
            d="M40 372 132 356 205 300 196 186 280 176"
            className="fill-none stroke-(--primary)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="280"
            cy="176"
            r="11"
            className="fill-background stroke-foreground"
            strokeWidth="6"
          />
        </svg>
        <div
          className={cn(
            'absolute top-[272px] left-[176px] flex items-center gap-1.5 rounded-full border-4 border-background px-3 py-1.5 font-bold',
            blue,
          )}
        >
          <Bus className="size-5" /> 42
        </div>
        <div className="absolute inset-x-5 top-[66px] flex items-center gap-2.5 rounded-full bg-background px-5 py-3.5">
          <Search className="size-5" />
          <span className={soft}>Where to?</span>
        </div>
      </div>
      <div className="relative -mt-8 flex flex-1 flex-col rounded-t-[30px] bg-background px-5 pt-3">
        <div className="mx-auto h-[5px] w-10 rounded-full bg-foreground/20" />
        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className={soft}>Market Square</div>
            <div className={large}>3 minutes</div>
          </div>
          <div className={cn('flex items-center gap-2 pb-1.5 text-[15px]', soft)}>
            <span className="size-2.5 rounded-full bg-(--success)" /> Live
          </div>
        </div>
        <div className="mt-3">
          {[
            ['42', 'Harbour', '2 stops away', '3'],
            ['7', 'Old Town', 'On time', '8'],
            ['42', 'Harbour', 'On time', '14'],
            ['15', 'Hospital', '4 minutes late', '19'],
          ].map(([line, to, state, wait], at) => (
            <div
              key={wait}
              className="flex items-center gap-4 border-border border-b py-3 last:border-0"
            >
              <span
                className={cn(
                  'grid h-9 w-12 place-items-center rounded-[11px] font-bold',
                  at ? 'bg-foreground/10' : blue,
                )}
              >
                {line}
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{to}</span>
                <span className={cn('block text-[14px]', soft)}>{state}</span>
              </span>
              <span className="font-bold text-[20px] tabular-nums">
                {wait}
                <span className={cn('ms-1 font-normal text-[14px]', soft)}>min</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <Tabs
        items={[
          [Bus, 'Stops'],
          [Route, 'Trips'],
          [Star, 'Saved'],
        ]}
      />
    </Phone>
  );
}

export function StockroomScreen() {
  return (
    <Browser
      label="Stockroom: a list of goods, with two running low"
      address="stockroom.example"
      className="w-[78%]"
    >
      <span className="flex items-center justify-between">
        <span className="font-semibold text-[3.6cqw] tracking-tight">Shelves</span>
        <span
          className={cn(
            'flex items-center gap-[1cqw] rounded-full bg-foreground/5 px-[2cqw] py-[1cqw]',
            soft,
          )}
        >
          <Search className="size-[2cqw]" /> Find an item
        </span>
      </span>
      <span className="mt-[2.4cqw] grid flex-1 content-start">
        {[
          ['Rice, 5 kg', 'Shelf 2', 24, false],
          ['Cooking oil', 'Shelf 2', 3, true],
          ['Matches', 'Counter', 61, false],
          ['Tinned fish', 'Shelf 4', 18, false],
          ['Soap', 'Shelf 1', 5, true],
          ['Tea bags', 'Shelf 4', 32, false],
        ].map(([name, place, count, low]) => (
          <span
            key={`${name}`}
            className="grid grid-cols-[2fr_1.2fr_1.2fr_auto] items-center border-border border-b py-[1.5cqw]"
          >
            <span className="font-medium">{name}</span>
            <span className={soft}>{place}</span>
            <span>
              {low ? (
                <span className={cn('rounded-full px-[1.6cqw] py-[0.4cqw] font-medium', blue)}>
                  Order soon
                </span>
              ) : null}
            </span>
            <span className="flex items-center gap-[1.2cqw] font-semibold tabular-nums">
              <Minus className="size-[2cqw]" />
              <span className="w-[3.4cqw] text-center">{count}</span>
              <Plus className="size-[2cqw]" />
            </span>
          </span>
        ))}
      </span>
    </Browser>
  );
}

export function ClinicLineScreen() {
  return (
    <Phone
      label="Clinic Line: you are fourth in line, and go in at about 10:40"
      className="w-[30%]"
    >
      <div className="flex items-center justify-between px-5">
        <div>
          <div className={soft}>Hill Road Clinic</div>
          <div className={large}>Your visit</div>
        </div>
        <div className="grid size-11 place-items-center rounded-full bg-foreground/5">
          <PhoneCall className="size-5" />
        </div>
      </div>
      <div className={cn('mx-5 mt-4 rounded-[28px] p-5', blue)}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[16px]">Your place in line</div>
            <div className="mt-1 font-bold text-[92px] leading-[0.9] tracking-tighter">4</div>
          </div>
          <div className="text-end">
            <div className="text-[16px]">Ticket</div>
            <div className="font-bold text-[24px]">B 27</div>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((place) => (
            <span
              key={place}
              className={cn(
                'h-2.5 flex-1 rounded-full bg-(--primary-foreground)',
                place > 2 && 'opacity-35',
              )}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[16px]">
          <span>Go in at about</span>
          <span className="font-bold">10:40</span>
        </div>
      </div>
      <div className="mx-5 mt-4 rounded-[24px] bg-foreground/5 px-4">
        {(
          [
            [MapPin, 'Leave home at 10:20', '12 minutes on foot'],
            [Stethoscope, 'Dr. Okoro, room 3', 'First floor, turn left'],
            [MessageSquareText, 'We will text you', 'When two people are left'],
          ] as const
        ).map(([Icon, title, text]) => (
          <div
            key={title}
            className="flex items-center gap-4 border-border border-b py-3.5 last:border-0"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block font-semibold">{title}</span>
              <span className={cn('block text-[15px]', soft)}>{text}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="grid gap-2.5 px-5 pt-4 text-center font-semibold text-[18px]">
        <div className={cn('rounded-full py-4', blue)}>I am on my way</div>
        <div className="rounded-full bg-foreground/5 py-4">Give my place away</div>
      </div>
      <Tabs
        items={[
          [Ticket, 'Today'],
          [CalendarDays, 'Visits'],
          [User, 'Family'],
        ]}
      />
    </Phone>
  );
}

export function FirstRainScreen() {
  return (
    <Browser
      label="First Rain: a chart of rain over ten days, with Thursday best for planting"
      address="firstrain.example"
      className="w-[78%]"
    >
      <span className="flex items-start justify-between">
        <span>
          <span className="block font-semibold text-[3.6cqw] tracking-tight">
            Plant on Thursday
          </span>
          <span className={cn('block', soft)}>Three wet days follow it</span>
        </span>
        <CloudRain className="size-[6cqw]" />
      </span>
      <span className="mt-[3cqw] flex flex-1 items-end gap-[1.6cqw]">
        {[
          ['Mon', 8],
          ['Tue', 4],
          ['Wed', 12],
          ['Thu', 62],
          ['Fri', 88],
          ['Sat', 74],
          ['Sun', 40],
          ['Mon', 22],
          ['Tue', 10],
          ['Wed', 16],
        ].map(([day, wet], at) => (
          <span
            key={`${day}${wet}`}
            className="flex h-full flex-1 flex-col justify-end gap-[1cqw] text-center"
          >
            <span
              className={cn('rounded-t-[0.8cqw]', at === 3 ? 'bg-(--primary)' : 'bg-foreground/15')}
              style={{ height: `${wet}%` }}
            />
            <span className={at === 3 ? 'font-semibold' : soft}>{day}</span>
          </span>
        ))}
      </span>
    </Browser>
  );
}
