import type { ReactNode } from 'react';

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="block h-auto w-full select-none fill-foreground font-medium"
    >
      <rect width="800" height="500" className="fill-muted" />
      {children}
    </svg>
  );
}

const quiet = 'fill-muted-foreground';
const onPrimary = 'fill-primary-foreground';
const strong = 'font-semibold';
const pill = '[rx:min(56px,calc(var(--radius-3xl,1.5rem)*2.4))]';
const large = '[rx:var(--radius-3xl,1.5rem)]';
const small = '[rx:var(--radius-xl,0.75rem)]';

export function Appointment() {
  return (
    <Scene label="Three large choices: Friday at 09:40, Monday at 14:00, or a call">
      <rect x="70" y="62" width="660" height="112" className={`fill-primary ${pill}`} />
      <text x="118" y="134" fontSize="46" className={`${onPrimary} ${strong}`}>
        Friday 09:40
      </text>
      <rect x="70" y="194" width="660" height="112" className={`fill-card ${pill}`} />
      <text x="118" y="266" fontSize="46" className={strong}>
        Monday 14:00
      </text>
      <rect x="70" y="326" width="660" height="112" className={`fill-card ${pill}`} />
      <text x="118" y="398" fontSize="46" className={strong}>
        Call me instead
      </text>
    </Scene>
  );
}

function Tall({ children, phone }: { children: ReactNode; phone?: boolean }) {
  return (
    <g transform="translate(230 42)">
      <rect
        width="340"
        height="520"
        rx={phone ? 40 : 4}
        className="fill-card stroke-foreground"
        strokeWidth="7"
      />
      {children}
    </g>
  );
}

export function AppointmentBefore() {
  return (
    <Scene label="A letter listing rules about missed visits, ending with a phone number">
      <Tall>
        <text x="32" y="70" fontSize="25" className={strong}>
          Notice: missed visit
        </text>
        <text x="32" y="104" fontSize="16" className={quiet}>
          Rules you have broken
        </text>
        {[0, 1, 2].map((rule) => (
          <g key={rule} transform={`translate(32 ${134 + rule * 78})`}>
            <text fontSize="17" y="16">
              {rule + 1}.
            </text>
            {[250, 232, 168].map((width, line) => (
              <rect
                key={width}
                x="26"
                y={4 + line * 19}
                width={width}
                height="8"
                rx="4"
                className="fill-muted-foreground/45"
              />
            ))}
          </g>
        ))}
        <text x="32" y="398" fontSize="17">
          To book again, call the desk.
        </text>
      </Tall>
    </Scene>
  );
}

export function AppointmentAfter() {
  return (
    <Scene label="A phone that offers three new times">
      <Tall phone>
        <text x="32" y="70" fontSize="25" className={strong}>
          You missed 10:20.
        </text>
        <text x="32" y="104" fontSize="16" className={quiet}>
          That happens. Pick a new time.
        </text>
        {['Friday 09:40', 'Monday 14:00', 'Call me instead'].map((text, index) => (
          <g key={text} transform={`translate(28 ${132 + index * 78})`}>
            <rect
              width="284"
              height="64"
              className={`${index ? 'fill-muted' : 'fill-primary'} ${large}`}
            />
            <text x="22" y="39" fontSize="19" className={index ? '' : onPrimary}>
              {text}
            </text>
          </g>
        ))}
        <text x="32" y="398" fontSize="17" className={quiet}>
          Your doctor is still Dr Holm.
        </text>
      </Tall>
    </Scene>
  );
}

export function Ferry() {
  return (
    <Scene label="A departure board. The cancelled ferry says to take bus 4 instead">
      <rect width="800" height="500" className="fill-card" />
      {[
        ['14:10', 'Holm', 'Left'],
        ['15:10', 'Holm', 'Take bus 4, 15:20'],
        ['16:10', 'Holm', 'Ask us at 15:30'],
        ['17:10', 'Strand', 'On time'],
      ].map(([time, place, state], index) => (
        <g key={time} transform={`translate(0 ${34 + index * 110})`}>
          {index === 1 ? (
            <rect x="26" width="748" height="102" className={`fill-primary ${large}`} />
          ) : null}
          <text
            y="66"
            fontSize="40"
            className={`${index === 1 ? onPrimary : 'fill-foreground'} ${strong}`}
          >
            <tspan x="58">{time}</tspan>
            <tspan x="212">{place}</tspan>
            <tspan x="390" fontSize="34">
              {state}
            </tspan>
          </text>
        </g>
      ))}
    </Scene>
  );
}

function Sign({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="386" y="320" width="28" height="200" className="fill-foreground" />
      <rect x="110" y="76" width="580" height="262" className={`fill-foreground ${large}`} />
      <text x="152" y="140" fontSize="30" className="fill-background">
        15:10 Holm
      </text>
      {children}
    </>
  );
}

export function FerryBefore() {
  return (
    <Scene label="A sign on a post that only says cancelled">
      <Sign>
        <text x="152" y="222" fontSize="68" className={`fill-background ${strong}`}>
          CANCELLED
        </text>
      </Sign>
    </Scene>
  );
}

export function FerryAfter() {
  return (
    <Scene label="The same sign. It says to take bus 4 at 15:20, and that the ticket still works">
      <Sign>
        <text x="152" y="216" fontSize="52" className={`fill-background ${strong}`}>
          Take bus 4 at 15:20
        </text>
        <rect x="146" y="252" width="396" height="54" className={`fill-background ${small}`} />
        <text x="168" y="288" fontSize="26">
          Your ticket still works
        </text>
      </Sign>
    </Scene>
  );
}

export function Parcel() {
  return (
    <Scene label="A parcel with a label that says another one is on its way">
      <path
        d="M150 168 L400 60 L650 168 L650 430 L400 540 L150 430 Z"
        className="fill-foreground"
      />
      <path d="M164 178 L393 277 L393 520 L164 421 Z" className="fill-card" />
      <path d="M636 178 L407 277 L407 520 L636 421 Z" className="fill-card" />
      <path d="M400 76 L625 169 L400 266 L175 169 Z" className="fill-card" />
      <path d="M288 122 L513 217 L513 300 L479 315 L479 232 L254 136 Z" className="fill-primary" />
      <g transform="matrix(1 0.432 0 1 186 232)">
        <rect width="186" height="112" className={`fill-foreground ${small}`} />
        <text x="18" y="46" fontSize="25" className={`fill-background ${strong}`}>
          Sent again.
        </text>
        <text x="18" y="80" fontSize="18" className="fill-background">
          Here on Friday
        </text>
      </g>
    </Scene>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <g transform="translate(90 56)">
      <rect
        width="620"
        height="520"
        className={`fill-card stroke-foreground ${large}`}
        strokeWidth="7"
      />
      <path d="M0 48h620" className="stroke-foreground" strokeWidth="5" />
      {[28, 50, 72].map((x) => (
        <circle key={x} cx={x} cy="25" r="7" />
      ))}
      {children}
    </g>
  );
}

export function ParcelBefore() {
  return (
    <Scene label="A web page with a claim form and many empty boxes">
      <Page>
        <text x="48" y="112" fontSize="30" className={strong}>
          Claim form 7B
        </text>
        {['Proof of sending', 'Proof of value', 'Photo of the step', 'Reason for claim'].map(
          (field, index) => (
            <g
              key={field}
              transform={`translate(${48 + (index % 2) * 272} ${150 + Math.floor(index / 2) * 104})`}
            >
              <text fontSize="17">{field}</text>
              <rect
                y="14"
                width="252"
                height="50"
                className={`fill-none stroke-foreground ${small}`}
                strokeWidth="2.5"
              />
            </g>
          ),
        )}
        <text x="48" y="384" fontSize="17" className={quiet}>
          We reply within 28 days.
        </text>
      </Page>
    </Scene>
  );
}

export function ParcelAfter() {
  return (
    <Scene label="The same web page. It says sorry, and offers another parcel or the money back">
      <Page>
        <text x="48" y="112" fontSize="30" className={strong}>
          We lost it. We will put it right.
        </text>
        <text x="48" y="150" fontSize="19" className={quiet}>
          You do not need to prove anything.
        </text>
        {[
          ['Send another', 'Here on Friday'],
          ['Money back', 'Today'],
        ].map(([title, note], index) => (
          <g key={title} transform={`translate(${48 + index * 272} 190)`}>
            <rect
              width="252"
              height="140"
              className={`${index ? 'fill-muted' : 'fill-primary'} ${large}`}
            />
            <text x="26" y="62" fontSize="25" className={`${index ? '' : onPrimary} ${strong}`}>
              {title}
            </text>
            <text x="26" y="96" fontSize="18" className={index ? '' : onPrimary}>
              {note}
            </text>
          </g>
        ))}
        <text x="48" y="384" fontSize="17">
          Or talk to a person
        </text>
      </Page>
    </Scene>
  );
}

export function Boiler() {
  const marks = Array.from({ length: 13 }, (_, index) => -210 + index * 20);
  return (
    <Scene label="A pressure dial with its needle in the low part">
      <circle cx="400" cy="296" r="246" className="fill-foreground" />
      <circle cx="400" cy="296" r="230" className="fill-card" />
      <path
        d="M242.4 387 A182 182 0 0 1 243.800 202.600"
        className="fill-none stroke-primary"
        strokeWidth="26"
      />
      {marks.map((angle, index) => (
        <rect
          key={angle}
          x="582"
          y={index % 3 ? 294 : 292}
          width={index % 3 ? 16 : 28}
          height={index % 3 ? 4 : 8}
          transform={`rotate(${angle} 400 296)`}
        />
      ))}
      <path d="M396 284 L404 308 L246 352 Z" />
      <circle cx="400" cy="296" r="24" />
      <text x="400" y="412" fontSize="30" textAnchor="middle" className={strong}>
        The water is low
      </text>
    </Scene>
  );
}

function Display({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="130" y="62" width="540" height="376" className={`fill-foreground ${large}`} />
      <rect x="170" y="102" width="460" height="226" className={`fill-card ${small}`} />
      {[300, 400, 500].map((x) => (
        <circle key={x} cx={x} cy="383" r="25" className="fill-background" />
      ))}
      {children}
    </>
  );
}

export function BoilerBefore() {
  return (
    <Scene label="A boiler display that only says F22">
      <Display>
        <text x="400" y="254" fontSize="118" textAnchor="middle" className={strong}>
          F22
        </text>
      </Display>
    </Scene>
  );
}

export function BoilerAfter() {
  return (
    <Scene label="The same display. It says the water is low and to open the left tap">
      <Display>
        <text x="204" y="168" fontSize="37" className={strong}>
          The water is low.
        </text>
        <text x="204" y="214" fontSize="25">
          Open the left tap until it says stop.
        </text>
        <rect x="204" y="246" width="392" height="26" rx="13" className="fill-muted" />
        <rect x="204" y="246" width="112" height="26" rx="13" className="fill-primary" />
        <text x="596" y="308" fontSize="17" textAnchor="end" className={quiet}>
          F22
        </text>
      </Display>
    </Scene>
  );
}

export function Portrait() {
  return (
    <svg
      role="img"
      aria-label="A simple portrait of a person with short hair"
      viewBox="0 0 400 480"
      preserveAspectRatio="xMidYMid slice"
      className="block size-full select-none"
    >
      <rect width="400" height="480" className="fill-muted" />
      <g className="fill-primary" opacity="0.4">
        <path d="M164 284h72v80h-72zM200 122c43 0 78 42 78 94s-35 94-78 94-78-42-78-94 35-94 78-94z" />
      </g>
      <path
        d="M44 480c0-98 50-136 120-142 4 46 68 46 72 0 70 6 120 44 120 142z"
        className="fill-primary"
      />
      <path
        d="M116 222c-22-92 26-142 90-142 62 0 104 44 80 138-10-10-14-36-18-54-44 16-96 12-126-8-6 24-14 46-26 66z"
        className="fill-foreground"
      />
    </svg>
  );
}
