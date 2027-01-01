'use client';

import { useInView, useReducedMotion } from 'motion/react';
import { type ComponentPropsWithoutRef, type CSSProperties, useId, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';
import { useGaze } from './gaze';
import {
  ACCESSORY_BACK,
  ACCESSORY_FRONT,
  ACCESSORY_SHADE,
  CupLid,
  Gummy,
  Layer,
  Straw,
} from './parts';
import {
  type AvatarAccessory,
  type AvatarBody,
  type AvatarPalette,
  BODIES,
  getAvatar,
  hashSeed,
  PALETTES,
} from './shapes';
import { CHARACTER_STYLES } from './styles';

export type AvatarState = 'idle' | 'thinking' | 'speaking' | 'sleeping';

export type AgentAvatarProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  seed: string;

  size?: number;

  state?: AvatarState;

  body?: AvatarBody;

  palette?: AvatarPalette;

  accessory?: AvatarAccessory;

  gaze?: boolean;

  animated?: boolean;
};

const COMPACT_SIZE = 28;
const COMPACT_EYES = 1.25;
const EYE_Y = 92;
const EYE_CENTER = 104;
const MOUTH_X = 103;
const MOUTH_Y = 119;
const PHASES = 52;
const UNSAFE_ID = /[^\w-]/g;

const percent = (value: number) => `${value / 2}%`;

const CapsuleEye = ({ x }: { x: number }) => (
  <rect height="30" rx="7" transform={`rotate(8 ${x} ${EYE_Y})`} width="14" x={x - 7} y="77" />
);

export const AgentAvatar = ({
  accessory,
  animated = true,
  'aria-label': ariaLabel,
  body,
  className,
  gaze = true,
  palette,
  seed,
  size = 96,
  state = 'idle',
  style,
  ...props
}: AgentAvatarProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const id = `agent${useId().replace(UNSAFE_ID, '')}`;
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref);

  const picked = getAvatar(seed);
  const bodyName = body ?? picked.body;
  const paletteName = palette ?? picked.palette;
  const isCup = bodyName === 'cup';
  const accessoryName = isCup ? 'none' : (accessory ?? picked.accessory);
  const look = `${bodyName}-${paletteName}-${accessoryName}`;
  const [shown, setShown] = useState({ changes: 0, look });
  if (shown.look !== look) {
    setShown({ changes: shown.changes + 1, look });
  }

  const canMove = animated && !reduceMotion;
  useGaze(ref, gaze && canMove && inView && (state === 'idle' || state === 'speaking'));

  const shape = BODIES[bodyName];
  const { eye, tones, trim } = PALETTES[paletteName];
  const [faceX, faceY] = shape.face;
  const eyeX = EYE_CENTER + faceX;
  const eyeY = EYE_Y + faceY;
  const compact = size <= COMPACT_SIZE;
  const Back = ACCESSORY_BACK[accessoryName];
  const Front = ACCESSORY_FRONT[accessoryName];
  const shade = ACCESSORY_SHADE[accessoryName];
  const accessoryProps = { body: shape, id: `${id}-extra`, tones: trim };
  const faceScale = compact
    ? `translate(${eyeX} ${eyeY}) scale(${COMPACT_EYES}) translate(${-eyeX} ${-eyeY})`
    : undefined;

  return (
    <span
      aria-label={ariaLabel ?? seed}
      className={cn('relative inline-block shrink-0 select-none', className)}
      data-motion={canMove ? 'on' : 'off'}
      data-paused={inView ? undefined : ''}
      data-slot="agent-avatar"
      data-state={state}
      ref={ref}
      role="img"
      style={
        {
          '--agent-eye-x': percent(eyeX),
          '--agent-eye-y': percent(eyeY),
          '--agent-mouth-x': percent(MOUTH_X + faceX),
          '--agent-mouth-y': percent(MOUTH_Y - 2 + faceY),
          '--agent-phase': `${-(hashSeed(seed) % PHASES) / 10}s`,
          height: size,
          width: size,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <style href="onekit-agent-avatar" precedence="default">
        {CHARACTER_STYLES}
      </style>
      {compact ? null : (
        <Layer part="glow">
          <defs>
            <filter height="700%" id={`${id}-glow`} width="220%" x="-60%" y="-300%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter height="1100%" id={`${id}-glow-core`} width="160%" x="-30%" y="-500%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          <ellipse
            cx="100"
            cy="177"
            style={{ fill: tones[1] }}
            filter={`url(#${id}-glow)`}
            opacity=".6"
            rx="50"
            ry="8"
          />
          <ellipse
            cx="100"
            cy="175"
            style={{ fill: tones[2] }}
            filter={`url(#${id}-glow-core)`}
            opacity=".75"
            rx="27"
            ry="3.5"
          />
        </Layer>
      )}
      <span
        className="absolute inset-0 block"
        data-changed={shown.changes > 0 ? '' : undefined}
        data-part="pop"
        key={shown.changes}
      >
        <span className="absolute inset-0 block" data-part="squash">
          {isCup ? <Straw id={id} tones={trim} /> : null}
          {Back ? <Back {...accessoryProps} /> : null}
          <Layer>
            <defs>
              <filter height="700%" id={`${id}-soft`} width="140%" x="-20%" y="-300%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
              <filter height="700%" id={`${id}-line`} width="140%" x="-20%" y="-300%">
                <feGaussianBlur stdDeviation=".9" />
              </filter>
            </defs>
            <Gummy box={shape.box} d={shape.d} id={`${id}-body`} tones={tones}>
              {isCup ? <CupLid id={id} tones={tones} /> : null}
              {shade ? (
                <path
                  d={shade}
                  style={{ fill: tones[0] }}
                  filter={`url(#${id}-soft)`}
                  opacity=".6"
                />
              ) : null}
            </Gummy>
          </Layer>
          <span className="absolute inset-0 block" data-part="look">
            <span className="absolute inset-0 block" data-part="awake">
              <Layer part="lid">
                <g style={{ fill: eye }} transform={faceScale}>
                  <g transform={`translate(${faceX} ${faceY})`}>
                    <CapsuleEye x={90} />
                    <CapsuleEye x={118} />
                  </g>
                </g>
              </Layer>
            </span>
            <Layer part="asleep">
              <g transform={faceScale}>
                <path
                  d="M81 94q8 8 16 0M110 94q8 8 16 0"
                  fill="none"
                  style={{ stroke: eye }}
                  strokeLinecap="round"
                  strokeWidth="6"
                  transform={`translate(${faceX} ${faceY})`}
                />
              </g>
            </Layer>
            <Layer part="mouth">
              <ellipse
                cx={MOUTH_X + faceX}
                cy={MOUTH_Y + faceY}
                style={{ fill: eye }}
                rx="7"
                ry="6"
              />
            </Layer>
          </span>
          {Front ? <Front {...accessoryProps} /> : null}
        </span>
      </span>
    </span>
  );
};
