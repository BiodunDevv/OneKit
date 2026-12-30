'use client';

import { ChevronLeft, ChevronRight, Shield } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/registry/lib/ease';
import { useLocale, useMessages } from '@/registry/lib/i18n';
import { Tooltip } from '@/registry/ui/tooltip';

export const knockoutBracketMessages = {
  label: 'Tournament bracket',
  previousRound: 'Previous round',
  nextRound: 'Next round',
  showing: 'Showing {rounds}',
  thirdPlace: 'Third place play-off',
  tbd: 'TBD',
  fullTime: 'FT',
  fullTimePenalties: 'FT (P)',
  sideScore: '{team} {score}',
  sideScorePenalties: '{team} {score} ({penalties} on penalties)',
  matchResult: '{round}: {home}, {away}',
  matchVersus: '{round}: {home} versus {away}',
  winner: '{team} won',
};

export type KnockoutBracketMessages = typeof knockoutBracketMessages;

type Translate = (
  key: keyof KnockoutBracketMessages,
  values?: Record<string, string | number>,
) => string;

export type Team = {
  name: string;
  logo?: string;
  code?: string;
};

export type MatchSide = {
  team: Team | null;
  score: number | null;
  penalties?: number | null;
};

export type Match = {
  id: string;
  date?: string;
  time?: string;
  status?: 'finished' | 'upcoming';
  home: MatchSide;
  away: MatchSide;
  winner?: 'home' | 'away';
  badge?: string;
};

export type Round = {
  name: string;
  matches: Match[];
};

export interface KnockoutBracketProps {
  rounds: Round[];
  initialRound?: number;
  thirdPlace?: Match;
  thirdPlaceLabel?: string;
  labels?: Partial<KnockoutBracketMessages>;
  className?: string;
}

const CARD_W = 208;
const CARD_H = 84;
const GAP_X = 32;
const GAP_Y = 10;
const COL_W = CARD_W + GAP_X;
const ROW = CARD_H + GAP_Y;
const VISIBLE_COLS = 3;
const CONNECTOR_POCKET = 12;
const CONNECTOR_STEM = GAP_X - CONNECTOR_POCKET;
const HEADER_H = 40;
const PAD_X = 8;
const PAD_Y = 6;

const REFLOW = {
  type: 'spring',
  stiffness: 260,
  damping: 32,
  mass: 0.9,
} as const;

const REFLOW_OPACITY = {
  duration: 0.28,
  ease: EASE_OUT,
} as const;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

const colX = (r: number, page: number) => PAD_X + (r - page) * COL_W;
const isInWindow = (r: number, page: number, visibleCols: number) =>
  r >= page && r < page + visibleCols;

type Connector = {
  key: string;
  x: number;
  y: number;
  height: number;
  visible: boolean;
};

function BracketConnector({ connector, transition }: { connector: Connector; transition: object }) {
  const { x, y, height, visible } = connector;
  const geo = visible
    ? transition
    : {
        ...transition,
        x: { duration: 0 },
        y: { duration: 0 },
        height: { duration: 0 },
      };
  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ x, y, height, opacity: visible ? 1 : 0 }}
      transition={geo}
      className="pointer-events-none absolute left-0 top-0 rounded-r-xl border-y border-r border-border"
      style={{ width: CONNECTOR_POCKET, willChange: 'transform' }}
    >
      <span
        className="absolute left-full top-1/2 h-px bg-border"
        style={{ width: CONNECTOR_STEM }}
      />
    </motion.div>
  );
}

const crestSrc = (team: Team) =>
  team.logo ?? (team.code ? `https://flagcdn.com/w80/${team.code}.png` : null);

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0])
    .join('')
    .toUpperCase();

function TeamCrest({ team }: { team: Team | null }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolved = team ? crestSrc(team) : null;
  const src = resolved === failedSrc ? null : resolved;

  return (
    <span className="flex h-3.5 w-5 shrink-0 items-center justify-center">
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          draggable={false}
          onError={() => setFailedSrc(src)}
          className={cn(
            'shrink-0 rounded-[3px] border border-border/40',
            team?.logo ? 'size-3.5 border-transparent object-contain' : 'h-3.5 w-5 object-cover',
          )}
        />
      ) : team ? (
        <span className="grid size-3.5 place-items-center rounded-full bg-foreground/10 text-[8px] font-medium leading-none text-foreground">
          {initials(team.name)}
        </span>
      ) : (
        <Shield className="size-3.5 fill-current text-muted-foreground/50" />
      )}
    </span>
  );
}

function WinnerMarker() {
  return (
    <svg viewBox="0 0 6 8" aria-hidden="true" className="h-2 w-1.5 shrink-0 fill-foreground">
      <path d="M6 0 0 4 6 8Z" />
    </svg>
  );
}

function TeamRow({
  side,
  isWinner,
  decided,
  tbd,
}: {
  side: MatchSide;
  isWinner: boolean;
  decided: boolean;
  tbd: string;
}) {
  const dim = decided && !isWinner;
  return (
    <div className="flex h-5 items-center gap-2">
      <TeamCrest team={side.team} />
      <span
        className={cn(
          'min-w-0 flex-1 truncate text-[13px] font-medium',
          dim && 'text-muted-foreground',
        )}
      >
        {side.team?.name ?? tbd}
      </span>
      {side.score != null && (
        <span
          className={cn(
            'shrink-0 text-[13px] font-medium tabular-nums',
            dim && 'text-muted-foreground',
          )}
        >
          {side.penalties != null ? `${side.score} (${side.penalties})` : side.score}
        </span>
      )}
      <span className="flex w-1.5 shrink-0 items-center">{isWinner && <WinnerMarker />}</span>
    </div>
  );
}

function sideLabel(side: MatchSide, t: Translate) {
  const team = side.team?.name ?? t('tbd');
  if (side.score == null) return team;
  return side.penalties != null
    ? t('sideScorePenalties', { team, score: side.score, penalties: side.penalties })
    : t('sideScore', { team, score: side.score });
}

const isFinished = (m: Match) => (m.status ? m.status === 'finished' : m.winner != null);

function matchLabel(roundName: string, m: Match, t: Translate) {
  const finished = isFinished(m);
  const sides = t(finished ? 'matchResult' : 'matchVersus', {
    round: roundName,
    home: sideLabel(m.home, t),
    away: sideLabel(m.away, t),
  });
  const schedule = finished ? [] : [m.date, m.time].filter(Boolean);
  const when = schedule.length ? `, ${schedule.join(', ')}` : '';
  const winnerName = m.winner ? m[m.winner].team?.name : undefined;
  const outcome = winnerName ? `, ${t('winner', { team: winnerName })}` : '';
  return `${sides}${when}${outcome}`;
}

function MatchCard({ match, t }: { match: Match; t: Translate }) {
  const finished = isFinished(match);
  const decided = finished && match.winner != null;
  const shootout = match.home.penalties != null || match.away.penalties != null;
  const badge = match.badge ?? (finished ? t(shootout ? 'fullTimePenalties' : 'fullTime') : null);

  return (
    <div
      style={{ width: CARD_W, height: CARD_H }}
      className="flex flex-col justify-center gap-1 rounded-xl border border-border bg-card px-2.5"
    >
      <div className="flex h-4 items-center justify-between gap-2">
        <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground leading-4">
          {[match.date, match.time].filter(Boolean).join(', ')}
        </span>
        {badge && (
          <span className="shrink-0 rounded-full bg-background px-1.5 font-medium text-[10px] text-muted-foreground leading-4">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-0.5">
        <TeamRow
          side={match.home}
          decided={decided}
          isWinner={decided && match.winner === 'home'}
          tbd={t('tbd')}
        />
        <TeamRow
          side={match.away}
          decided={decided}
          isWinner={decided && match.winner === 'away'}
          tbd={t('tbd')}
        />
      </div>
    </div>
  );
}

export function KnockoutBracket({
  rounds,
  initialRound = 1,
  thirdPlace,
  thirdPlaceLabel: thirdPlaceProp,
  labels,
  className,
}: KnockoutBracketProps) {
  const t = useMessages('knockoutBracket', knockoutBracketMessages, labels);
  const { locale } = useLocale();
  const thirdPlaceLabel = thirdPlaceProp ?? t('thirdPlace');
  const reduce = useReducedMotion();
  const visibleCols = Math.min(VISIBLE_COLS, rounds.length);
  const maxPage = Math.max(0, rounds.length - Math.min(2, rounds.length));
  const [rawPage, setPage] = useState(initialRound);
  const page = clamp(rawPage, 0, maxPage);

  const transition = reduce ? { duration: 0 } : { ...REFLOW, opacity: REFLOW_OPACITY };

  const pageStatus = useMemo(() => {
    const names = rounds.slice(page, page + visibleCols).map((round) => round.name);
    return t('showing', {
      rounds: new Intl.ListFormat(locale ?? 'en').format(names),
    });
  }, [rounds, page, visibleCols, t, locale]);

  const { cy, containerHeight, connectors } = useMemo(() => {
    const centers: number[][] = new Array(rounds.length);
    const base = rounds[page];
    if (!base) return { cy: centers, containerHeight: 0, connectors: [] };
    centers[page] = base.matches.map((_, i) => PAD_Y + i * ROW + CARD_H / 2);
    for (let r = page + 1; r < rounds.length; r++) {
      const feeders = centers[r - 1]!;
      const row: number[] = [];
      for (let k = 0; k < rounds[r]!.matches.length; k++) {
        const top = feeders[2 * k]!;
        if (top == null) {
          const prev = row[k - 1];
          row[k] = prev == null ? PAD_Y + CARD_H / 2 : prev + ROW;
        } else {
          row[k] = (top + (feeders[2 * k + 1] ?? top)) / 2;
        }
      }
      centers[r] = row;
    }
    for (let r = page - 1; r >= 0; r--) {
      const half = ROW / 2 ** (page - r + 1);
      centers[r] = rounds[r]!.matches.map((_, i) => {
        const parent = centers[r + 1]![Math.floor(i / 2)] ?? PAD_Y;
        return parent + (i % 2 === 0 ? -half : half);
      });
    }

    const list: Connector[] = [];
    for (let r = 1; r < rounds.length; r++) {
      const feederRight = colX(r - 1, page) + CARD_W;
      const visible = isInWindow(r, page, visibleCols) && isInWindow(r - 1, page, visibleCols);
      rounds[r]!.matches.forEach((_, k) => {
        const yTop = centers[r - 1]![2 * k] ?? centers[r]![k]!;
        const yBot = centers[r - 1]![2 * k + 1] ?? yTop;
        list.push({
          key: `${r}-${k}`,
          x: feederRight,
          y: yTop,
          height: Math.max(0, yBot - yTop),
          visible,
        });
      });
    }

    const lowest = Math.max(PAD_Y + CARD_H / 2, ...centers.slice(page, page + visibleCols).flat());
    return {
      cy: centers,
      containerHeight: lowest + CARD_H / 2 + PAD_Y,
      connectors: list,
    };
  }, [rounds, page, visibleCols]);

  const containerWidth = visibleCols * CARD_W + (visibleCols - 1) * GAP_X + 2 * PAD_X;

  if (rounds.length === 0) return null;

  return (
    <div className={cn('w-full max-w-full overflow-x-auto overscroll-x-contain', className)}>
      <section
        aria-label={t('label')}
        className="relative mx-auto"
        style={{ width: containerWidth }}
      >
        <div className="sr-only" aria-live="polite">
          {pageStatus}
        </div>

        <div className="relative" style={{ height: HEADER_H }}>
          <div className="absolute inset-0 overflow-hidden">
            {rounds.map((round, r) => (
              <motion.div
                key={round.name}
                aria-hidden={isInWindow(r, page, visibleCols) ? undefined : true}
                initial={false}
                animate={{
                  x: colX(r, page),
                  opacity: isInWindow(r, page, visibleCols) ? 1 : 0,
                }}
                transition={transition}
                className="absolute left-0 top-0 flex h-full items-center justify-center text-sm font-medium text-foreground"
                style={{ width: CARD_W }}
              >
                {round.name}
              </motion.div>
            ))}
          </div>
          {page > 0 && (
            <Tooltip content={t('previousRound')} side="right">
              <button
                type="button"
                onClick={() => setPage((p) => clamp(clamp(p, 0, maxPage) - 1, 0, maxPage))}
                aria-label={t('previousRound')}
                style={{ left: PAD_X }}
                className="group absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full outline-none"
              >
                <span className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors group-hover:bg-foreground/10 group-hover:text-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <ChevronLeft className="size-5" />
                </span>
              </button>
            </Tooltip>
          )}
          {page < maxPage && (
            <Tooltip content={t('nextRound')} side="left">
              <button
                type="button"
                onClick={() => setPage((p) => clamp(clamp(p, 0, maxPage) + 1, 0, maxPage))}
                aria-label={t('nextRound')}
                style={{ right: PAD_X }}
                className="group absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full outline-none"
              >
                <span className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors group-hover:bg-foreground/10 group-hover:text-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <ChevronRight className="size-5" />
                </span>
              </button>
            </Tooltip>
          )}
        </div>

        <motion.div
          className="relative overflow-hidden"
          initial={false}
          animate={{ height: containerHeight }}
          transition={transition}
          style={{ width: containerWidth }}
        >
          {connectors.map((c) => (
            <BracketConnector key={c.key} connector={c} transition={transition} />
          ))}

          {rounds.map((round, r) => {
            const roundVisible = isInWindow(r, page, visibleCols);
            return (
              <ul
                key={round.name}
                aria-label={round.name}
                aria-hidden={roundVisible ? undefined : true}
                className="m-0 list-none p-0"
              >
                {round.matches.map((match, k) => (
                  <motion.li
                    key={match.id}
                    aria-label={matchLabel(round.name, match, t)}
                    initial={false}
                    animate={{
                      x: colX(r, page),
                      y: cy[r]![k]! - CARD_H / 2,
                      opacity: roundVisible ? 1 : 0,
                    }}
                    transition={transition}
                    className="absolute left-0 top-0"
                    style={{ willChange: 'transform' }}
                  >
                    <MatchCard match={match} t={t} />
                  </motion.li>
                ))}
              </ul>
            );
          })}
        </motion.div>

        {thirdPlace && (
          <div className="mt-3 border-t border-border pt-3" style={{ paddingLeft: PAD_X }}>
            <ul aria-label={thirdPlaceLabel} className="m-0 list-none p-0">
              <li aria-label={matchLabel(thirdPlaceLabel, thirdPlace, t)}>
                <p className="mb-1.5 text-muted-foreground text-xs">{thirdPlaceLabel}</p>
                <MatchCard match={thirdPlace} t={t} />
              </li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

export const TEAMS = {
  southAfrica: { name: 'South Africa', code: 'za' },
  canada: { name: 'Canada', code: 'ca' },
  netherlands: { name: 'Netherlands', code: 'nl' },
  morocco: { name: 'Morocco', code: 'ma' },
  germany: { name: 'Germany', code: 'de' },
  paraguay: { name: 'Paraguay', code: 'py' },
  france: { name: 'France', code: 'fr' },
  sweden: { name: 'Sweden', code: 'se' },
  belgium: { name: 'Belgium', code: 'be' },
  senegal: { name: 'Senegal', code: 'sn' },
  usa: { name: 'USA', code: 'us' },
  bosnia: { name: 'Bosnia and Herzegovina', code: 'ba' },
  spain: { name: 'Spain', code: 'es' },
  austria: { name: 'Austria', code: 'at' },
  portugal: { name: 'Portugal', code: 'pt' },
  croatia: { name: 'Croatia', code: 'hr' },
  brazil: { name: 'Brazil', code: 'br' },
  japan: { name: 'Japan', code: 'jp' },
  ivoryCoast: { name: "Côte d'Ivoire", code: 'ci' },
  norway: { name: 'Norway', code: 'no' },
  mexico: { name: 'Mexico', code: 'mx' },
  ecuador: { name: 'Ecuador', code: 'ec' },
  england: { name: 'England', code: 'gb-eng' },
  drCongo: { name: 'DR Congo', code: 'cd' },
  switzerland: { name: 'Switzerland', code: 'ch' },
  algeria: { name: 'Algeria', code: 'dz' },
  colombia: { name: 'Colombia', code: 'co' },
  ghana: { name: 'Ghana', code: 'gh' },
  australia: { name: 'Australia', code: 'au' },
  egypt: { name: 'Egypt', code: 'eg' },
  argentina: { name: 'Argentina', code: 'ar' },
  caboVerde: { name: 'Cabo Verde', code: 'cv' },
} satisfies Record<string, Team>;

export const ROUNDS: Round[] = [
  {
    name: 'Round of 32',
    matches: [
      {
        id: 'r32-1',
        date: 'Mon, 29 Jun',
        status: 'finished',
        home: { team: TEAMS.southAfrica, score: 0 },
        away: { team: TEAMS.canada, score: 1 },
        winner: 'away',
      },
      {
        id: 'r32-2',
        date: 'Tue, 30 Jun',
        status: 'finished',
        home: { team: TEAMS.netherlands, score: 1, penalties: 2 },
        away: { team: TEAMS.morocco, score: 1, penalties: 3 },
        winner: 'away',
      },
      {
        id: 'r32-3',
        date: 'Tue, 30 Jun',
        status: 'finished',
        home: { team: TEAMS.germany, score: 1, penalties: 3 },
        away: { team: TEAMS.paraguay, score: 1, penalties: 4 },
        winner: 'away',
      },
      {
        id: 'r32-4',
        date: 'Wed, 1 Jul',
        status: 'finished',
        home: { team: TEAMS.france, score: 3 },
        away: { team: TEAMS.sweden, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-5',
        date: 'Thu, 2 Jul',
        status: 'finished',
        home: { team: TEAMS.belgium, score: 3 },
        away: { team: TEAMS.senegal, score: 2 },
        winner: 'home',
      },
      {
        id: 'r32-6',
        date: 'Thu, 2 Jul',
        status: 'finished',
        home: { team: TEAMS.usa, score: 2 },
        away: { team: TEAMS.bosnia, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-7',
        date: 'Fri, 3 Jul',
        status: 'finished',
        home: { team: TEAMS.spain, score: 3 },
        away: { team: TEAMS.austria, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-8',
        date: 'Fri, 3 Jul',
        status: 'finished',
        home: { team: TEAMS.portugal, score: 2 },
        away: { team: TEAMS.croatia, score: 1 },
        winner: 'home',
      },
      {
        id: 'r32-9',
        date: 'Mon, 29 Jun',
        status: 'finished',
        home: { team: TEAMS.brazil, score: 2 },
        away: { team: TEAMS.japan, score: 1 },
        winner: 'home',
      },
      {
        id: 'r32-10',
        date: 'Tue, 30 Jun',
        status: 'finished',
        home: { team: TEAMS.ivoryCoast, score: 1 },
        away: { team: TEAMS.norway, score: 2 },
        winner: 'away',
      },
      {
        id: 'r32-11',
        date: 'Wed, 1 Jul',
        status: 'finished',
        home: { team: TEAMS.mexico, score: 2 },
        away: { team: TEAMS.ecuador, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-12',
        date: 'Wed, 1 Jul',
        status: 'finished',
        home: { team: TEAMS.england, score: 2 },
        away: { team: TEAMS.drCongo, score: 1 },
        winner: 'home',
      },
      {
        id: 'r32-13',
        date: 'Fri, 3 Jul',
        status: 'finished',
        home: { team: TEAMS.switzerland, score: 2 },
        away: { team: TEAMS.algeria, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-14',
        date: 'Sat, 4 Jul',
        status: 'finished',
        home: { team: TEAMS.colombia, score: 1 },
        away: { team: TEAMS.ghana, score: 0 },
        winner: 'home',
      },
      {
        id: 'r32-15',
        date: 'Fri, 3 Jul',
        status: 'finished',
        home: { team: TEAMS.australia, score: 1, penalties: 2 },
        away: { team: TEAMS.egypt, score: 1, penalties: 4 },
        winner: 'away',
      },
      {
        id: 'r32-16',
        date: 'Sat, 4 Jul',
        status: 'finished',
        home: { team: TEAMS.argentina, score: 3 },
        away: { team: TEAMS.caboVerde, score: 2 },
        winner: 'home',
      },
    ],
  },
  {
    name: 'Round of 16',
    matches: [
      {
        id: 'r16-1',
        date: 'Sat, 4 Jul',
        status: 'finished',
        home: { team: TEAMS.canada, score: 0 },
        away: { team: TEAMS.morocco, score: 3 },
        winner: 'away',
      },
      {
        id: 'r16-2',
        date: 'Sun, 5 Jul',
        status: 'finished',
        home: { team: TEAMS.paraguay, score: 0 },
        away: { team: TEAMS.france, score: 1 },
        winner: 'away',
      },
      {
        id: 'r16-3',
        date: 'Mon, 6 Jul',
        status: 'finished',
        home: { team: TEAMS.usa, score: 1 },
        away: { team: TEAMS.belgium, score: 4 },
        winner: 'away',
      },
      {
        id: 'r16-4',
        date: 'Mon, 6 Jul',
        status: 'finished',
        home: { team: TEAMS.portugal, score: 0 },
        away: { team: TEAMS.spain, score: 1 },
        winner: 'away',
      },
      {
        id: 'r16-5',
        date: 'Mon, 6 Jul',
        status: 'finished',
        home: { team: TEAMS.brazil, score: 1 },
        away: { team: TEAMS.norway, score: 2 },
        winner: 'away',
      },
      {
        id: 'r16-6',
        date: 'Mon, 6 Jul',
        status: 'finished',
        home: { team: TEAMS.mexico, score: 2 },
        away: { team: TEAMS.england, score: 3 },
        winner: 'away',
      },
      {
        id: 'r16-7',
        date: 'Tue, 7 Jul',
        status: 'finished',
        home: { team: TEAMS.switzerland, score: 0, penalties: 4 },
        away: { team: TEAMS.colombia, score: 0, penalties: 3 },
        winner: 'home',
      },
      {
        id: 'r16-8',
        date: 'Tue, 7 Jul',
        status: 'finished',
        home: { team: TEAMS.argentina, score: 3 },
        away: { team: TEAMS.egypt, score: 2 },
        winner: 'home',
      },
    ],
  },
  {
    name: 'Quarter-finals',
    matches: [
      {
        id: 'qf-1',
        date: 'Fri, 10 Jul',
        time: '4:00 am',
        status: 'finished',
        home: { team: TEAMS.france, score: 2 },
        away: { team: TEAMS.morocco, score: 0 },
        winner: 'home',
      },
      {
        id: 'qf-2',
        date: 'Sat, 11 Jul',
        time: '3:00 am',
        status: 'finished',
        home: { team: TEAMS.spain, score: 2 },
        away: { team: TEAMS.belgium, score: 1 },
        winner: 'home',
      },
      {
        id: 'qf-3',
        date: 'Today',
        status: 'finished',
        home: { team: TEAMS.norway, score: 1 },
        away: { team: TEAMS.england, score: 2 },
        winner: 'away',
      },
      {
        id: 'qf-4',
        date: 'Today',
        status: 'finished',
        home: { team: TEAMS.argentina, score: 3 },
        away: { team: TEAMS.switzerland, score: 1 },
        winner: 'home',
      },
    ],
  },
  {
    name: 'Semi-finals',
    matches: [
      {
        id: 'sf-1',
        date: 'Wed, 15 Jul',
        time: '4:00 am',
        status: 'upcoming',
        home: { team: TEAMS.france, score: null },
        away: { team: TEAMS.spain, score: null },
      },
      {
        id: 'sf-2',
        date: 'Thu, 16 Jul',
        time: '3:00 am',
        status: 'upcoming',
        home: { team: TEAMS.england, score: null },
        away: { team: TEAMS.argentina, score: null },
      },
    ],
  },
  {
    name: 'Final',
    matches: [
      {
        id: 'f-1',
        date: 'Mon, 20 Jul',
        time: '3:00 am',
        status: 'upcoming',
        home: { team: null, score: null },
        away: { team: null, score: null },
      },
    ],
  },
];

export const THIRD_PLACE: Match = {
  id: 'tp-1',
  date: 'Sun, 19 Jul',
  time: '3:00 am',
  status: 'upcoming',
  home: { team: null, score: null },
  away: { team: null, score: null },
};
