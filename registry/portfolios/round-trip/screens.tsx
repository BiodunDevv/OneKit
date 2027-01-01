import {
  BedDouble,
  Bike,
  Check,
  ClipboardList,
  CornerUpRight,
  KeyRound,
  MapPin,
  PackageOpen,
  Search,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Browser, Phone, Tabs } from '../shared/scene';

const soft = 'text-muted-foreground';
const main = 'bg-(--primary) text-(--primary-foreground)';
const tall = 'w-[34%]';
const wide = 'w-[78%]';
const large = 'font-bold text-[32px] leading-tight tracking-tight';

export function TruingScreen() {
  return (
    <Phone
      label="Truing: today’s repairs, with the brakes of a blue tourer at the top"
      className={tall}
    >
      <div className="px-5">
        <div className={soft}>Thursday</div>
        <div className={large}>Six to fix</div>
      </div>
      <div className={cn('mx-5 mt-5 rounded-[26px] p-5', main)}>
        <div className="flex items-center justify-between">
          <span>1040</span>
          <Bike className="size-6" />
        </div>
        <div className="mt-6 font-bold text-[25px] leading-tight tracking-tight">
          Brakes, blue tourer
        </div>
        <div className="mt-1">Wanted by four</div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-(--primary-foreground)/25">
          <div className="h-full w-2/3 rounded-full bg-(--primary-foreground)" />
        </div>
      </div>
      <div className="px-5 pt-4">
        {[
          ['1041', 'New chain', 'Friday'],
          ['1042', 'Puncture, back', 'Today'],
          ['1043', 'Wheel is not round', 'Monday'],
          ['1044', 'It makes a noise', 'Saturday'],
        ].map(([id, text, day]) => (
          <div
            key={id}
            className="flex items-center gap-4 border-border border-b py-[15px] last:border-0"
          >
            <span className={cn('w-11 text-[15px]', soft)}>{id}</span>
            <span className="flex-1 font-semibold">{text}</span>
            <span className={cn('text-[15px]', soft)}>{day}</span>
          </div>
        ))}
      </div>
      <Tabs
        items={[
          [ClipboardList, 'Today'],
          [Search, 'Find'],
          [User, 'You'],
        ]}
      />
    </Phone>
  );
}

export function LatchScreen() {
  return (
    <Browser
      label="Latch: the next guest arrives at 15:10 and room 12 is clean"
      address="latch.example"
      className={wide}
    >
      <span className="flex items-end justify-between">
        <span>
          <span className={cn('block', soft)}>Next</span>
          <span className="block font-semibold text-[6cqw] leading-none tracking-tight">
            15:10, two guests
          </span>
        </span>
        <span className={cn('rounded-[1.4cqw] px-[2.4cqw] py-[1.2cqw] font-medium', main)}>
          Give key 12
        </span>
      </span>
      <span className="mt-auto grid grid-cols-6 gap-[1cqw]">
        {[11, 12, 13, 14, 15, 16, 21, 22, 23, 24, 25, 26].map((room) => (
          <span
            key={room}
            className={cn(
              'grid h-[8.4cqw] content-between rounded-[1.2cqw] bg-foreground/5 p-[1.1cqw]',
              room === 12 && main,
            )}
          >
            <span className="font-semibold">{room}</span>
            {room % 3 === 2 && room !== 12 ? (
              <KeyRound className="size-[2.2cqw]" />
            ) : room === 12 ? (
              <Check className="size-[2.2cqw]" />
            ) : (
              <BedDouble className={cn('size-[2.2cqw]', soft)} />
            )}
          </span>
        ))}
      </span>
      <span className="mt-[2.4cqw] flex justify-between border-border border-t pt-[1.6cqw]">
        {[
          ['16:00', 'One guest, late lunch'],
          ['18:30', 'Four guests, two keys'],
        ].map(([time, text]) => (
          <span key={time}>
            <span className="font-semibold">{time}</span> <span className={soft}>{text}</span>
          </span>
        ))}
      </span>
    </Browser>
  );
}

export function CrateScreen() {
  return (
    <Phone label="Halfcrate: stop 7 of 23 is 14 Mill Lane, by the blue door" className={tall}>
      <div className="relative mx-5 h-[250px] shrink-0 overflow-hidden rounded-[28px] bg-foreground/5">
        <svg
          viewBox="0 0 360 250"
          aria-hidden="true"
          className="absolute inset-0 size-full fill-none"
        >
          <path
            d="M-10 200C60 190 70 120 140 125S230 190 290 150 330 60 380 40M70-10 110 260M250-10 220 260M-10 60 370 90"
            className="stroke-foreground/10"
            strokeWidth="16"
          />
          <path
            d="M20 196C60 180 76 124 140 125S230 190 276 156"
            className="stroke-(--primary)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="20" cy="196" r="9" className="fill-foreground" />
        </svg>
        <MapPin className="absolute top-[104px] left-[258px] size-10 fill-(--primary) text-(--primary-foreground)" />
      </div>
      <div className="px-5 pt-6">
        <div className={soft}>Stop 7 of 23</div>
        <div className="mt-1 font-bold text-[36px] leading-tight tracking-tight">14 Mill Lane</div>
        <div className="mt-2 text-[20px]">Leave it by the blue door. Mind the cat.</div>
        <div className="mt-5 flex items-center gap-4 border-border border-y py-4">
          <PackageOpen className="size-6" />
          <span className="flex-1 font-medium">One half crate</span>
          <span className={soft}>No beetroot</span>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-[72px_1fr] gap-3 px-5 pb-3">
        <span className="grid h-[72px] place-items-center rounded-[24px] bg-foreground/5">
          <CornerUpRight className="size-7" />
        </span>
        <span
          className={cn(
            'grid h-[72px] place-items-center rounded-[24px] font-semibold text-[21px]',
            main,
          )}
        >
          Delivered
        </span>
      </div>
      <div className="mx-auto mb-2 h-[5px] w-36 rounded-full bg-foreground" />
    </Phone>
  );
}

export function BoxfileScreen() {
  return (
    <Browser
      label="Boxfile: three results for Tanner Street, with the shelf of each"
      address="boxfile.example"
      className={wide}
    >
      <span className="flex items-center gap-[1.6cqw] rounded-[1.6cqw] bg-foreground/5 px-[2.4cqw] py-[1.9cqw] text-[3cqw]">
        <Search className="size-[3cqw]" />
        Tanner Street
      </span>
      <span className={cn('mt-[2.6cqw]', soft)}>Also looking for Tannerstrete and Tan. St.</span>
      <span className="mt-auto grid">
        {[
          ['Drawing of a tannery, front and yard', 'about 1887', 'Shelf 14, box 3'],
          ['Rent book, numbers 2 to 30', '1891 to 1904', 'Shelf 9, box 11'],
          ['Photograph of a flood', '1902, or the other one', 'Shelf 22, box 1'],
        ].map(([text, year, shelf], index) => (
          <span
            key={text}
            className="grid grid-cols-[1.9fr_1.1fr_auto] items-center gap-[1.5cqw] border-border border-t py-[2.1cqw]"
          >
            <span className="font-medium">{text}</span>
            <span className={soft}>{year}</span>
            <span
              className={cn(
                'rounded-full px-[1.8cqw] py-[0.6cqw]',
                index ? 'bg-foreground/5' : main,
              )}
            >
              {shelf}
            </span>
          </span>
        ))}
      </span>
    </Browser>
  );
}
