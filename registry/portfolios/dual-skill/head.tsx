'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { Craft } from './types';

const ink = {
  stroke: 'var(--line)',
  strokeWidth: 9,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;
const line = { ...ink, fill: 'none' } as const;

const curls =
  'M67 350A42 42 0 0 1 59 287A44 44 0 0 1 72 224A44 44 0 0 1 98 166A44 44 0 0 1 137 116A44 44 0 0 1 188 79A44 44 0 0 1 246 57A44 44 0 0 1 308 50A44 44 0 0 1 370 55A44 44 0 0 1 429 75A44 44 0 0 1 481 109A44 44 0 0 1 522 156A44 44 0 0 1 551 212A44 44 0 0 1 567 273A44 44 0 0 1 569 337L500 446H140Z';

function Both({ children }: { children: ReactNode }) {
  return (
    <>
      <g>{children}</g>
      <g transform="matrix(-1 0 0 1 640 0)">{children}</g>
    </>
  );
}

const hairline =
  'M164 350C160 250 214 176 320 176C426 176 480 250 476 350C462 290 430 262 396 262C372 236 344 250 320 262C296 250 268 236 244 262C210 262 178 290 164 350Z';
const shoulders =
  'M40 1400V860C44 770 120 716 250 690C270 742 370 742 390 690C520 716 596 770 600 860V1400Z';

function Behind({ craft }: { craft: Craft }) {
  if (craft === 'plan')
    return (
      <>
        <path
          {...ink}
          fill="var(--hair)"
          d="M236 130C220 60 270 26 320 26C370 26 420 60 404 130Z"
        />
        <path {...ink} fill="var(--accent-art)" d="M240 118C280 138 360 138 400 118V146H240Z" />
        <path {...ink} fill="var(--sheet)" d={shoulders} />
        <Both>
          <path {...ink} fill="var(--hair)" d="M40 1400V860C44 770 120 716 236 692L320 860V1400Z" />
          <path {...ink} fill="var(--cloth)" d="M206 700L250 684L320 860L196 776L228 752Z" />
        </Both>
      </>
    );
  return (
    <>
      <path {...ink} fill="var(--hair)" d={curls} />
      <Both>
        <path
          fill="none"
          stroke="var(--cloth)"
          strokeWidth={7}
          strokeLinecap="round"
          d="M92 290A30 30 0 0 1 128 262M118 212A30 30 0 0 1 158 192M166 146A30 30 0 0 1 208 134M232 108A30 30 0 0 1 276 104M104 352A28 28 0 0 1 130 330M196 186A26 26 0 0 1 232 170"
        />
      </Both>
      {craft === 'design' ? (
        <>
          <path {...ink} fill="var(--accent-art)" d={shoulders} />
          <path
            {...ink}
            fill="var(--accent-art)"
            d="M240 650C280 690 360 690 400 650V712C360 748 280 748 240 712Z"
          />
          <path {...line} strokeWidth={6} d="M244 680C284 716 356 716 396 680" />
          <path {...line} d="M150 1400V800M490 1400V800" />
        </>
      ) : (
        <>
          <path {...ink} fill="var(--cloth)" d={shoulders} />
          <path
            {...ink}
            fill="var(--cloth)"
            d="M176 712C196 650 236 640 252 640C262 706 378 706 388 640C404 640 444 650 464 712C430 772 210 772 176 712Z"
          />
          <path {...line} d="M276 752V830M364 752V816" />
        </>
      )}
    </>
  );
}

function Face({ bare }: { bare: boolean }) {
  const lids = useRef<SVGGElement>(null);

  useEffect(() => {
    const node = lids.current;
    if (!node?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blink = node.animate(
      [
        { opacity: 0, offset: 0 },
        { opacity: 0, offset: 0.93 },
        { opacity: 1, offset: 0.935 },
        { opacity: 1, offset: 0.965 },
        { opacity: 0, offset: 0.97 },
        { opacity: 0, offset: 1 },
      ],
      { duration: 4600, iterations: Number.POSITIVE_INFINITY },
    );
    const watch = new IntersectionObserver(([entry]) =>
      entry?.isIntersecting ? blink.play() : blink.pause(),
    );
    watch.observe(node);
    return () => {
      watch.disconnect();
      blink.cancel();
    };
  }, []);

  return (
    <>
      <path {...ink} fill="var(--skin)" d="M250 560V690C250 720 390 720 390 690V560Z" />
      <path fill="var(--shade)" d="M254 600C290 650 350 650 386 600V650C350 690 290 690 254 650Z" />
      <Both>
        <path
          {...ink}
          fill="var(--skin)"
          d="M166 372C130 350 118 388 128 424C136 456 158 470 176 458Z"
        />
        <path {...line} strokeWidth={6} d="M146 386C140 400 146 420 158 430" />
      </Both>
      <path
        {...ink}
        fill="var(--skin)"
        d="M320 170C220 170 164 240 164 340C164 420 172 480 200 530C232 586 280 622 320 622C360 622 408 586 440 530C468 480 476 420 476 340C476 240 420 170 320 170Z"
      />
      <Both>
        <path
          fill="var(--shade)"
          d="M169 400C176 470 190 520 214 552C236 582 262 600 290 612C250 566 226 520 214 470C206 440 188 420 169 400Z"
        />
      </Both>
      <Both>
        <path
          fill="var(--hair)"
          d="M206 338C226 312 262 308 292 324L290 342C262 330 232 334 210 350Z"
        />
      </Both>
      {bare ? (
        <>
          <Both>
            <path
              {...ink}
              strokeWidth={7}
              fill="var(--sheet)"
              d="M212 382C226 358 268 356 286 388C266 402 232 402 212 382Z"
            />
          </Both>
          <g data-pupil="" className="transition-transform duration-300 ease-out">
            {[250, 390].map((x) => (
              <g key={x}>
                <circle cx={x} cy="379" r="15" fill="var(--hair)" />
                <circle cx={x + 5} cy="373" r="4.5" fill="var(--sheet)" />
              </g>
            ))}
          </g>
          <g ref={lids} opacity="0">
            <Both>
              <path
                {...ink}
                strokeWidth={7}
                fill="var(--skin)"
                d="M208 384C224 352 270 352 290 388C266 406 232 406 208 384Z"
              />
            </Both>
          </g>
          <Both>
            <path {...line} strokeWidth={10} d="M206 382C222 352 270 350 290 388" />
          </Both>
        </>
      ) : null}
      <Both>
        <path
          {...line}
          strokeWidth={7}
          d="M298 398C296 430 284 446 276 460C272 478 290 484 300 478"
        />
      </Both>
      <path {...line} strokeWidth={7} d="M306 486C314 492 326 492 334 486" />
      <path
        {...ink}
        strokeWidth={6}
        fill="var(--lips)"
        d="M258 534C284 516 304 512 320 520C336 512 356 516 382 534C360 562 340 570 320 570C300 570 280 562 258 534Z"
      />
      <path {...line} strokeWidth={6} d="M260 535C290 540 350 540 380 535" />
    </>
  );
}

function Designer() {
  return (
    <>
      <path {...ink} fill="var(--hair)" d={hairline} />
      <path
        {...ink}
        fill="var(--accent-art)"
        d="M150 300C170 204 240 160 320 160C400 160 470 204 490 300C470 262 420 222 320 222C220 222 170 262 150 300Z"
      />
      <Both>
        <g fill="var(--sheet)">
          <circle cx="200" cy="236" r="9" />
          <circle cx="246" cy="206" r="9" />
          <circle cx="294" cy="191" r="9" />
        </g>
        <circle cx="142" cy="496" r="30" {...line} strokeWidth={16} />
        <circle cx="142" cy="496" r="30" fill="none" stroke="var(--accent-art)" strokeWidth={6} />
      </Both>
      <g fill="var(--accent-art)">
        <path d="M214 452l26-8 4 12-26 8z" />
        <path d="M220 476l18-5 3 10-18 5z" />
      </g>
      <g transform="rotate(-24 140 330)">
        <path {...ink} fill="var(--sheet)" d="M40 318H168V344H40L14 331Z" />
        <path fill="var(--accent-art)" d="M60 322H164V340H60Z" />
      </g>
    </>
  );
}

function Developer() {
  return (
    <>
      <path {...ink} fill="var(--hair)" d={hairline} />
      <path {...line} strokeWidth={44} d="M128 370C118 130 210 62 320 62C430 62 522 130 512 370" />
      <path
        fill="none"
        stroke="var(--sheet)"
        strokeWidth={26}
        strokeLinecap="round"
        d="M128 370C118 130 210 62 320 62C430 62 522 130 512 370"
      />
      <Both>
        <path
          {...ink}
          fill="var(--sheet)"
          d="M92 346C92 326 166 326 166 346V478C166 498 92 498 92 478Z"
        />
        <path
          {...ink}
          fill="var(--accent-art)"
          d="M74 372C74 356 112 356 112 372V452C112 468 74 468 74 452Z"
        />
        <rect {...ink} x="186" y="342" width="122" height="88" rx="22" fill="var(--accent-art)" />
      </Both>
      <path
        fill="none"
        stroke="var(--sheet)"
        strokeWidth={7}
        strokeLinecap="round"
        d="M208 364H246M258 364H284M218 385H270M208 406H232M244 406H286M354 364H378M392 364H430M366 385H420M354 406H396M408 406H432"
      />
      <path {...line} d="M308 372C314 364 326 364 332 372" />
    </>
  );
}

function Manager() {
  return (
    <>
      <path
        {...ink}
        fill="var(--hair)"
        d="M158 368C146 220 220 136 320 136C420 136 494 220 482 368C470 300 440 250 320 232C200 250 170 300 158 368Z"
      />
      <path
        fill="none"
        stroke="var(--cloth)"
        strokeWidth={7}
        strokeLinecap="round"
        d="M320 150V226M262 158C226 188 200 226 190 270M378 158C414 188 440 226 450 270M292 150C270 176 246 204 236 238M348 150C370 176 394 204 404 238"
      />
      <Both>
        <circle cx="146" cy="484" r="11" {...ink} strokeWidth={6} fill="var(--accent-art)" />
        <path {...line} strokeWidth={16} d="M138 412C138 520 190 560 246 562" />
        <path
          fill="none"
          stroke="var(--sheet)"
          strokeWidth={6}
          d="M138 412C138 520 190 560 246 562"
        />
        <rect {...ink} x="230" y="548" width="38" height="24" rx="12" fill="var(--accent-art)" />
        <rect {...ink} x="116" y="366" width="44" height="74" rx="20" fill="var(--accent-art)" />
      </Both>
    </>
  );
}

const gear = { design: Designer, code: Developer, plan: Manager };

export function Head({ craft, className }: { craft: Craft; className?: string }) {
  const Gear = gear[craft];
  return (
    <svg
      viewBox="0 0 640 860"
      aria-hidden="true"
      className={cn('block h-auto w-full overflow-visible', className)}
    >
      <Behind craft={craft} />
      <Face bare={craft !== 'code'} />
      <Gear />
    </svg>
  );
}
