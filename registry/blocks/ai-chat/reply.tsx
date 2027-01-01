'use client';

import {
  Check,
  ChevronDown,
  LoaderCircle,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  TriangleAlert,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useId, useState } from 'react';
import { SPRING_PANEL } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { CopyButton } from '@/registry/ui/copy-button';
import { Message, MessageAvatar, MessageContent } from '@/registry/ui/message';
import { TextShimmer } from '@/registry/ui/text-shimmer';
import { Tooltip } from '@/registry/ui/tooltip';
import type { Say } from './messages';
import { ReplyText, safeLink } from './reply-text';
import type { ChatRating, ChatSource, ChatStep, ChatTurn } from './types';

const marks = {
  running: [LoaderCircle, 'animate-spin text-muted-foreground motion-reduce:animate-none'],
  done: [Check, 'text-success'],
  failed: [TriangleAlert, 'text-destructive'],
} as const;

function Steps({ steps, working, say }: { steps: ChatStep[]; working: boolean; say: Say }) {
  const [open, setOpen] = useState(false);
  const still = useReducedMotion() ?? false;
  const id = useId();
  const current = steps.findLast((step) => step.state === 'running');
  const label =
    working && current ? (
      <TextShimmer>{current.label}</TextShimmer>
    ) : steps.length === 1 ? (
      say('oneStep')
    ) : (
      say('steps', { count: steps.length })
    );
  return (
    <div data-slot="ai-chat-steps" className="w-full">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="-ms-2 inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full px-2 text-muted-foreground text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="min-w-0 truncate">{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>
      <motion.div
        id={id}
        inert={!open}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={still ? { duration: 0 } : SPRING_PANEL}
        className="overflow-hidden"
      >
        <ol className="relative my-1 flex flex-col gap-3 before:absolute before:inset-y-3 before:start-[9px] before:w-px before:bg-border">
          {steps.map((step) => {
            const [Icon, tone] = marks[step.state];
            return (
              <li key={step.id} className="relative flex gap-2.5 text-sm">
                <span className="grid size-5 shrink-0 place-items-center bg-background">
                  <Icon aria-hidden="true" className={cn('size-3.5', tone)} />
                </span>
                <span className="min-w-0 leading-5">
                  {step.label}
                  {step.state === 'failed' ? (
                    <span className="sr-only">. {say('stepFailed')}</span>
                  ) : null}
                  {step.detail ? (
                    <span className="block text-muted-foreground text-xs leading-5 [overflow-wrap:anywhere]">
                      {step.detail}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      </motion.div>
    </div>
  );
}

const siteOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

function Sources({ sources, say }: { sources: ChatSource[]; say: Say }) {
  const id = useId();
  return (
    <section aria-labelledby={id} data-slot="ai-chat-sources" className="w-full">
      <h3 id={id} className="mb-1.5 text-muted-foreground text-xs">
        {say('sources')}
      </h3>
      <ol className="flex flex-wrap gap-1.5">
        {sources.map((source, at) => (
          <li key={source.url} className="min-w-0 max-w-full">
            <a
              href={safeLink(source.url)}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-8 items-center gap-2 rounded-full border bg-card ps-1.5 pe-3 text-xs transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-muted font-medium text-[10px] tabular-nums">
                {at + 1}
              </span>
              <span className="truncate font-medium">{source.title}</span>
              <span className="shrink-0 text-muted-foreground max-sm:hidden">
                {siteOf(source.url)}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

const TOOL =
  'inline-grid size-8 place-items-center rounded-full text-muted-foreground transition-[background-color,color,scale] hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring active:scale-95 aria-pressed:bg-muted aria-pressed:text-foreground motion-reduce:transition-none [&_svg]:size-4';

export function Reply({
  turn,
  last,
  busy,
  avatar,
  canRate,
  onRetry,
  onRate,
  say,
}: {
  turn: ChatTurn;
  last: boolean;
  busy: boolean;
  avatar?: ReactNode;
  canRate: boolean;
  onRetry: () => void;
  onRate: (rating: ChatRating | undefined) => void;
  say: Say;
}) {
  const working = turn.state === 'working';
  const steps = turn.steps ?? [];
  const sources = turn.sources ?? [];
  const waiting = working && !turn.text && !steps.some((step) => step.state === 'running');
  return (
    <Message from="assistant" animateIn={working} className="gap-3">
      {avatar ? (
        <MessageAvatar className="overflow-visible bg-transparent [&_svg]:size-full">
          {avatar}
        </MessageAvatar>
      ) : null}
      <MessageContent className="gap-3 pt-0.5">
        {steps.length ? <Steps steps={steps} working={working} say={say} /> : null}
        {waiting ? (
          <TextShimmer className="text-sm leading-6">{say('thinking')}</TextShimmer>
        ) : null}
        {turn.text ? (
          <ReplyText text={turn.text} sources={sources} writing={working} say={say} />
        ) : null}
        {sources.length && !working ? <Sources sources={sources} say={say} /> : null}
        {turn.state === 'stopped' ? (
          <p className="text-muted-foreground text-sm">{say('stopped')}</p>
        ) : null}
        {turn.state === 'failed' ? (
          <p role="alert" className="flex items-center gap-2 text-destructive text-sm">
            <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
            {say('failed')}
          </p>
        ) : null}
        {working ? null : (
          <div className="-ms-2 flex min-h-8 flex-wrap items-center gap-0.5">
            {turn.text ? (
              <CopyButton
                value={turn.text}
                labels={{ copy: say('copy') }}
                className={cn(TOOL, 'border-transparent')}
              />
            ) : null}
            {turn.text && canRate
              ? (['up', 'down'] as const).map((rating) => {
                  const name = say(rating === 'up' ? 'good' : 'bad');
                  const Icon = rating === 'up' ? ThumbsUp : ThumbsDown;
                  return (
                    <Tooltip key={rating} content={name} side="top">
                      <button
                        type="button"
                        aria-label={name}
                        aria-pressed={turn.rating === rating}
                        onClick={() => onRate(turn.rating === rating ? undefined : rating)}
                        className={TOOL}
                      >
                        <Icon
                          aria-hidden="true"
                          className={turn.rating === rating ? 'fill-current' : undefined}
                        />
                      </button>
                    </Tooltip>
                  );
                })
              : null}
            {last ? (
              turn.state === 'failed' || turn.state === 'stopped' ? (
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={busy}
                  onClick={onRetry}
                  className="ms-2"
                >
                  <RotateCcw aria-hidden="true" />
                  {say('again')}
                </Button>
              ) : (
                <Tooltip content={say('again')} side="top">
                  <button
                    type="button"
                    aria-label={say('again')}
                    disabled={busy}
                    onClick={onRetry}
                    className={TOOL}
                  >
                    <RotateCcw aria-hidden="true" />
                  </button>
                </Tooltip>
              )
            ) : null}
          </div>
        )}
      </MessageContent>
    </Message>
  );
}
