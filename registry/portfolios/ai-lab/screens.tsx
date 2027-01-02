import { BookOpen, Phone as Call, Check, Mic, Search, Sun, User, Waves, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Browser, Phone, Tabs } from '../shared/scene';

const soft = 'text-muted-foreground';
const main = 'bg-(--primary) text-(--primary-foreground)';
const tall = 'w-[36%]';
const large = 'font-bold text-[32px] leading-tight tracking-tight';
const said = `ms-auto max-w-[80%] rounded-[24px] rounded-ee-none px-5 py-3 ${main}`;
const reply = 'max-w-[90%] rounded-[24px] rounded-es-none bg-muted px-5 py-3';

export function MarginalScreen() {
  return (
    <Phone
      label="Marginal: a page of a book, with an answer that points to page 41"
      className={tall}
    >
      <div className="px-6">
        <div className={cn('text-[15px]', soft)}>Page 112</div>
        <div className="mt-3 text-[21px] leading-[1.62]">
          The bell rang twice and then not again. Nobody came down to the boat. On the quay, Aslak
          had already untied the rope, as if he had known.{' '}
          <span className={cn('box-decoration-clone rounded-md px-1', main)}>Aslak</span> never
          looked at the water when he spoke about it. He looked at the hands of the person who
          asked.
        </div>
      </div>
      <div className="mt-auto rounded-t-[34px] border-border border-t bg-card px-5 pt-6 pb-3">
        <div className="flex flex-col gap-3">
          <div className={said}>Who is Aslak again?</div>
          <div className={reply}>
            The ferryman. You met him in the fog, when he refused the money.
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-full border border-border px-5 py-3.5 font-semibold">
          <span className="flex items-center gap-3">
            <BookOpen className="size-5" />
            Go to page 41
          </span>
        </div>
        <div className="mx-auto mt-6 h-[5px] w-36 rounded-full bg-foreground" />
      </div>
    </Phone>
  );
}

const sound = [22, 46, 74, 38, 92, 60, 30, 78, 100, 54, 34, 82, 62, 26, 48, 18];

export function ForemanScreen() {
  return (
    <Phone
      label="Foreman: a spoken site report, with one question about the bolts"
      className={tall}
    >
      <div className="px-6">
        <div className={soft}>Thursday, north side</div>
        <div className={large}>Today’s report</div>
      </div>
      <div className="px-6 pt-5">
        {['North stairs finished', 'Two people off sick', 'Crane back on Monday'].map((text) => (
          <div
            key={text}
            className="flex items-center gap-4 border-border border-b py-4 font-medium"
          >
            <span className="grid size-7 place-items-center rounded-full bg-foreground text-background">
              <Check className="size-4" strokeWidth={3} />
            </span>
            {text}
          </div>
        ))}
      </div>
      <div className="mx-5 mt-5 rounded-[26px] bg-muted p-5">
        <div className={soft}>One question</div>
        <div className="mt-1 font-bold text-[24px] leading-tight tracking-tight">
          Which size of bolts?
        </div>
      </div>
      <div className="mt-auto flex flex-col items-center px-6 pb-3">
        <div className="flex h-16 w-full items-center justify-center gap-[7px]">
          {sound.map((height, index) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: the bars never change places
              key={index}
              className="w-[6px] rounded-full bg-(--primary)"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <span className={cn('mt-5 grid size-[84px] place-items-center rounded-full', main)}>
          <Mic className="size-9" />
        </span>
        <div className="mt-6 h-[5px] w-36 rounded-full bg-foreground" />
      </div>
    </Phone>
  );
}

export function KelpScreen() {
  return (
    <Phone label="Kelp: calm until ten, after that the forecasts disagree" className={tall}>
      <div className="px-6">
        <div className={soft}>Skarven to Lyngstad</div>
        <div className="mt-3 text-balance font-bold text-[38px] leading-[1.05] tracking-tight">
          Calm until ten. After that, nobody agrees.
        </div>
      </div>
      <div className={cn('mx-5 mt-7 rounded-[28px] p-5', main)}>
        <svg viewBox="0 0 300 120" aria-hidden="true" className="w-full fill-none stroke-current">
          <path d="M0 96C40 94 70 92 110 88" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M110 88C160 82 220 66 300 62M110 88C170 70 220 30 300 14M110 88C160 92 230 98 300 98"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
          <circle cx="110" cy="88" r="9" className="fill-current stroke-none" />
        </svg>
        <div className="mt-3 flex justify-between font-medium text-[15px]">
          <span>07:00</span>
          <span>10:00</span>
          <span>13:00</span>
        </div>
      </div>
      <div className="px-6 pt-4">
        {[
          [Sun, 'Coast forecast', '4 m/s'],
          [Wind, 'Harbour mast', '6 m/s'],
          [Waves, 'Sea model', '11 m/s'],
        ].map(([Icon, text, value]) => {
          const Each = Icon as typeof Sun;
          return (
            <div
              key={text as string}
              className="flex items-center gap-4 border-border border-b py-[15px] last:border-0"
            >
              <Each className="size-6" />
              <span className="flex-1 font-medium">{text as string}</span>
              <span className={soft}>{value as string}</span>
            </div>
          );
        })}
      </div>
      <Tabs
        items={[
          [Waves, 'Today'],
          [Search, 'Route'],
          [User, 'Boat'],
        ]}
      />
    </Phone>
  );
}

export function SecondPassScreen() {
  return (
    <Browser
      label="Second Pass: nothing has been decided, one form is due by 14 March"
      address="secondpass.example"
      className="w-[80%]"
    >
      <span className={soft}>Your letter from the city</span>
      <span className="mt-[1cqw] block text-balance font-semibold text-[5.4cqw] leading-[1.05] tracking-tight">
        Nothing has been decided yet.
      </span>
      <span className="mt-auto grid grid-cols-2 gap-[1.6cqw]">
        <span className={cn('grid h-[17cqw] content-between rounded-[1.8cqw] p-[2cqw]', main)}>
          They want one form
          <span className="font-semibold text-[4cqw] leading-none">By 14 March</span>
        </span>
        <span className="grid h-[17cqw] content-between rounded-[1.8cqw] bg-muted p-[2cqw]">
          Someone can help
          <span className="flex items-center gap-[1.2cqw] font-semibold text-[3cqw] leading-none">
            <Call className="size-[2.8cqw]" />
            Call Mari
          </span>
        </span>
      </span>
      <span className={cn('mt-[2cqw] border-border border-t pt-[1.6cqw]', soft)}>
        From the second paragraph. Your photo is deleted when you close this page.
      </span>
    </Browser>
  );
}
