import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  ChevronLeft,
  Download,
  Footprints,
  House,
  ListChecks,
  MapIcon,
  Mountain,
  Package,
  Play,
  Plus,
  Refrigerator,
  Search,
  Sunset,
  Timer,
  Trophy,
  User,
  Waves,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Photo } from '../shared/photo';
import { Phone, Tabs } from '../shared/scene';

const soft = 'text-muted-foreground';
const blue = 'bg-(--primary) text-(--primary-foreground)';
const large = 'font-bold text-[32px] leading-tight tracking-tight';

const photo = (id: string) => ({ src: `photo-${id}`, about: '' });

export function TallyScreen() {
  return (
    <Phone label="Tally: a run of 6.2 kilometres by the river, with its map and its pace">
      <div className="flex items-center justify-between px-5 pb-3">
        <div>
          <div className={soft}>Today, 07:12</div>
          <div className={large}>River loop</div>
        </div>
        <div className="grid size-11 place-items-center rounded-full bg-foreground/5">
          <ArrowUpRight className="size-5" />
        </div>
      </div>
      <div className="relative mx-5 h-[250px] shrink-0 overflow-hidden rounded-[26px] bg-foreground/5">
        <svg viewBox="0 0 362 250" aria-hidden="true" className="size-full">
          <g className="fill-none stroke-background" strokeWidth="7">
            <path d="M-10 60 380 22M-10 128 150 118 380 150M-10 212 380 232M62-10 92 260M162-10 150 260M248-10 262 120 240 260M330-10 318 260" />
          </g>
          <path
            d="M-10 176c70-34 120 20 190-6s110-62 200-38v44c-80-26-130 16-196 38s-120-28-194 8z"
            className="fill-(--info)/35"
          />
          <path
            d="M78 92c30-34 66-40 104-36s84-6 112 20 12 56-18 70-62 10-94 28-78 10-98-16-22-46-6-66z"
            className="fill-none stroke-(--primary)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="78"
            cy="92"
            r="9"
            className="fill-background stroke-foreground"
            strokeWidth="5"
          />
        </svg>
      </div>
      <div className="grid grid-cols-3 px-5 pt-5">
        {[
          ['6.2', 'km'],
          ['34:02', 'time'],
          ['5:29', 'per km'],
        ].map(([value, name]) => (
          <div key={name}>
            <div className="font-bold text-[30px] leading-none tracking-tight tabular-nums">
              {value}
            </div>
            <div className={cn('mt-1.5 text-[15px]', soft)}>{name}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-2.5 px-5 pt-5 text-[15px] tabular-nums">
        {[
          [1, '5:41', 74],
          [2, '5:33', 80],
          [3, '5:38', 76],
          [4, '5:24', 88],
          [5, '5:20', 92],
          [6, '5:12', 100],
        ].map(([at, pace, wide]) => (
          <div key={at} className="grid grid-cols-[1rem_1fr_2.5rem] items-center gap-3">
            <span className={soft}>{at}</span>
            <span className="h-3.5 overflow-hidden rounded-full bg-foreground/5">
              <span
                className={cn(
                  'block h-full rounded-full',
                  at === 6 ? 'bg-(--primary)' : 'bg-foreground/25',
                )}
                style={{ width: `${wide}%` }}
              />
            </span>
            <span className="text-end">{pace}</span>
          </div>
        ))}
      </div>
      <div className="mx-5 mt-5 flex items-center gap-3 rounded-[20px] bg-foreground/5 p-3.5">
        <Trophy className="size-6 shrink-0" />
        <div className="text-[15px]">
          <div className="font-semibold">Your fastest sixth kilometre</div>
          <div className={soft}>412 km so far this year</div>
        </div>
      </div>
      <Tabs
        on={1}
        items={[
          [House, 'Home'],
          [Footprints, 'Runs'],
          [Play, 'Start'],
          [ChartNoAxesColumn, 'Year'],
          [User, 'You'],
        ]}
      />
    </Phone>
  );
}

export function LarderScreen() {
  return (
    <Phone label="Larder: food to use soon, and a recipe that uses it up">
      <div className="flex items-center justify-between px-5">
        <div className={large}>Kitchen</div>
        <div className={cn('grid size-11 place-items-center rounded-full', blue)}>
          <Plus className="size-6" />
        </div>
      </div>
      <div
        className={cn(
          'mx-5 mt-3 flex items-center gap-2.5 rounded-[14px] bg-foreground/5 px-3.5 py-2.5',
          soft,
        )}
      >
        <Search className="size-5" /> Search 34 foods
      </div>
      <div className="relative mx-5 mt-4 h-[226px] shrink-0 overflow-hidden rounded-[26px]">
        <Photo photo={photo('1594195921911-f4aa05946d88')} sizes="320px" />
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-[18px] bg-background p-3.5">
          <div>
            <div className="font-semibold text-[18px] tracking-tight">Greens, eggs and feta</div>
            <div className={cn('flex items-center gap-1.5 text-[15px]', soft)}>
              <Timer className="size-4" /> 15 min, you have it all
            </div>
          </div>
          <div className={cn('rounded-full px-4 py-2 font-semibold text-[15px]', blue)}>Cook</div>
        </div>
      </div>
      <div className="flex items-baseline justify-between px-5 pt-5 pb-1">
        <div className="font-bold text-[21px] tracking-tight">Use soon</div>
        <div className={cn('text-[15px]', soft)}>5 foods</div>
      </div>
      <div className="px-5">
        {[
          ['Spinach', '200 g', 'Today', '1580910365203-91ea9115a319'],
          ['Milk', '2 bottles', 'Tomorrow', '1549127024-18ee7271c819'],
          ['Carrots', '1 bunch', '3 days', '1633380110125-f6e685676160'],
          ['Eggs', '9 left', '5 days', '1506976785307-8732e854ad03'],
          ['Feta', 'Half a block', '6 days', '1661349008073-136bed6e6788'],
        ].map(([food, much, left, id], at) => (
          <div
            key={food}
            className="flex items-center gap-3.5 border-border border-b py-2.5 last:border-0"
          >
            <div className="size-[46px] shrink-0 overflow-hidden rounded-[13px]">
              <Photo photo={photo(`${id}`)} sizes="48px" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">{food}</div>
              <div className={cn('text-[14px]', soft)}>{much}</div>
            </div>
            <div
              className={cn(
                'rounded-full px-3 py-1 font-medium text-[14px]',
                at === 0 ? blue : 'bg-foreground/5',
              )}
            >
              {left}
            </div>
          </div>
        ))}
      </div>
      <Tabs
        items={[
          [Refrigerator, 'Kitchen'],
          [BookOpen, 'Recipes'],
          [ListChecks, 'List'],
          [User, 'You'],
        ]}
      />
    </Phone>
  );
}

export function CoastlineScreen() {
  return (
    <Phone label="Coastline: the lighthouse path, with its map, the tide and the time it gets dark">
      <div className="relative -mt-[62px] h-[372px] shrink-0">
        <Photo photo={photo('1593627906979-dc2fdc503e32')} sizes="320px" />
        <div className="absolute inset-x-0 top-0 h-[58px] bg-background" />
        <div className="absolute inset-x-5 top-[72px] flex justify-between">
          {[ChevronLeft, Download].map((Icon, at) => (
            <div
              key={at ? 'save' : 'back'}
              className="grid size-11 place-items-center rounded-full bg-background"
            >
              <Icon className="size-5" />
            </div>
          ))}
        </div>
      </div>
      <div className="relative -mt-7 flex flex-1 flex-col rounded-t-[30px] bg-background px-5 pt-5">
        <div className={large}>Lighthouse path</div>
        <div className={cn('mt-0.5', soft)}>A loop from the car park, good shoes needed</div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {(
            [
              [Footprints, '7 km'],
              [Timer, '2 h 10'],
              [Mountain, '140 m'],
            ] as const
          ).map(([Icon, value]) => (
            <div
              key={value}
              className="flex items-center justify-center gap-2 rounded-[16px] bg-foreground/5 py-3 font-semibold text-[16px]"
            >
              <Icon className="size-[18px]" /> {value}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-[22px] bg-foreground/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <Waves className="size-5" /> Low tide at 14:10
            </div>
            <div className={cn('text-[15px]', soft)}>Now 11:20</div>
          </div>
          <svg viewBox="0 0 330 84" aria-hidden="true" className="mt-3 w-full overflow-visible">
            <path
              d="M0 20c40-22 76 2 116 30s84 34 124 4 62-46 90-38v68H0z"
              className="fill-(--info)/25"
            />
            <path
              d="M0 20c40-22 76 2 116 30s84 34 124 4 62-46 90-38"
              className="fill-none stroke-(--info)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M116 0v84"
              className="stroke-foreground"
              strokeWidth="2"
              strokeDasharray="3 5"
            />
            <circle
              cx="116"
              cy="50"
              r="7"
              className="fill-background stroke-foreground"
              strokeWidth="4"
            />
          </svg>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-[22px] bg-foreground/5 p-4">
          <Sunset className="size-6 shrink-0" />
          <div className="text-[15px]">
            <div className="font-semibold text-[17px]">Turn back by 18:30</div>
            <div className={soft}>It is dark at 19:42</div>
          </div>
        </div>
        <div className={cn('mt-4 rounded-full py-4 text-center font-semibold text-[18px]', blue)}>
          Start the walk
        </div>
        <div className="mx-auto mt-auto mb-2 h-[5px] w-36 rounded-full bg-foreground" />
      </div>
    </Phone>
  );
}

export function KilnScreen() {
  return (
    <Phone label="Kiln: booking a pottery wheel on Saturday at eleven, and a pot that is ready">
      <div className="flex items-center justify-between px-5">
        <div className={large}>Book a wheel</div>
        <div className="relative grid size-11 place-items-center rounded-full bg-foreground/5">
          <Bell className="size-5" />
          <span className="absolute top-2.5 right-3 size-2 rounded-full bg-(--primary)" />
        </div>
      </div>
      <div className="mx-5 mt-4 flex items-center gap-3.5 rounded-[22px] bg-foreground/5 p-3">
        <div className="size-[62px] shrink-0 overflow-hidden rounded-[15px]">
          <Photo photo={photo('1495100497150-fe209c585f50')} sizes="64px" />
        </div>
        <div className="text-[15px]">
          <div className="font-semibold text-[17px]">Your mug is ready</div>
          <div className={soft}>Out of the kiln this morning. Shelf 3.</div>
        </div>
      </div>
      <div className="mt-5 flex justify-between px-5 text-center">
        {[
          ['Wed', 14],
          ['Thu', 15],
          ['Fri', 16],
          ['Sat', 17],
          ['Sun', 18],
          ['Mon', 19],
        ].map(([day, date]) => (
          <div
            key={date}
            className={cn('w-[52px] rounded-[18px] py-2.5', date === 17 ? blue : 'bg-foreground/5')}
          >
            <div className={cn('text-[13px]', date !== 17 && soft)}>{day}</div>
            <div className="font-bold text-[20px]">{date}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-2.5 px-5 pt-5">
        {(
          [
            ['09:00', 'Full', 'With Marta', 0, '1604095616439-216735abec0c'],
            ['11:00', 'Wheel 4 is yours', 'With Marta', 2, '1577576223085-3eb295cd414f'],
            ['13:00', '3 wheels free', 'On your own', 1, '1536936812504-0e77dc3f0b40'],
            ['15:00', '1 wheel free', 'With Rui', 1, '1604095616439-216735abec0c'],
          ] as const
        ).map(([time, free, who, state, id]) => (
          <div
            key={time}
            className={cn(
              'flex items-center gap-3.5 rounded-[22px] border-2 p-2.5 pe-4',
              state === 2 ? 'border-(--primary)' : 'border-border',
              state === 0 && 'opacity-60',
            )}
          >
            <div className="size-[58px] shrink-0 overflow-hidden rounded-[14px]">
              <Photo photo={photo(id)} sizes="64px" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-[19px] tabular-nums tracking-tight">{time}</div>
              <div className={cn('text-[14px]', soft)}>{who}</div>
            </div>
            <div className={cn('text-[15px]', state === 2 ? 'font-semibold' : soft)}>{free}</div>
          </div>
        ))}
      </div>
      <div
        className={cn(
          'mx-5 mt-4 mb-4 flex items-center justify-between rounded-full px-6 py-4 font-semibold text-[18px]',
          blue,
        )}
      >
        <span>Book 11:00</span>
        <span>€24</span>
      </div>
      <Tabs
        items={[
          [CalendarDays, 'Book'],
          [Package, 'My pots'],
          [MapIcon, 'Studio'],
          [User, 'You'],
        ]}
      />
    </Phone>
  );
}
