'use client';

import { SquarePen } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, type ReactNode, useRef, useState } from 'react';
import { EASE_OUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Message, MessageContent } from '@/registry/ui/message';
import { MessageBubble, MessageBubbleContent } from '@/registry/ui/message-bubble';
import { MessageScroller } from '@/registry/ui/message-scroller';
import type { PromptModel } from '@/registry/ui/prompt-input';
import { Tooltip } from '@/registry/ui/tooltip';
import { Composer } from './composer';
import { Files } from './files';
import { type AiChatMessages, aiChatMessages } from './messages';
import { Reply } from './reply';
import type { ChatRating, ChatSend, ChatTurn } from './types';
import { useAiChat } from './use-ai-chat';

export interface AiChatProps extends Omit<ComponentPropsWithRef<'section'>, 'children' | 'title'> {
  onSend: ChatSend;
  onVoice?: (recording: Blob, signal: AbortSignal) => Promise<string>;
  onRate?: (turn: ChatTurn, rating: ChatRating | undefined) => void;
  onTurnsChange?: (turns: ChatTurn[]) => void;
  defaultTurns?: ChatTurn[];
  suggestions?: string[];
  models?: PromptModel[];
  defaultModel?: string;
  avatar?: ReactNode;
  attachments?: boolean;
  accept?: string;
  maxFiles?: number;
  maxSize?: number;
  header?: ReactNode;
  footer?: ReactNode;
  canClear?: boolean;
  labels?: Partial<AiChatMessages>;
}

export function AiChat({
  onSend,
  onVoice,
  onRate,
  onTurnsChange,
  defaultTurns,
  suggestions = [],
  models,
  defaultModel,
  avatar,
  attachments = true,
  accept,
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024,
  header,
  footer,
  canClear = true,
  labels,
  className,
  ...props
}: AiChatProps) {
  const say = useMessages('aiChat', aiChatMessages, labels);
  const still = useReducedMotion() ?? false;
  const root = useRef<HTMLElement>(null);
  const [text, setText] = useState('');
  const [model, setModel] = useState(defaultModel ?? models?.[0]?.value);
  const [round, setRound] = useState(0);
  const chat = useAiChat({ onSend, defaultTurns, model, onTurnsChange });
  const empty = chat.turns.length === 0;
  const focusText = () =>
    requestAnimationFrame(() => root.current?.querySelector('textarea')?.focus());

  const composer = (
    <Composer
      key={round}
      text={text}
      onTextChange={setText}
      onSend={chat.send}
      busy={chat.busy}
      onStop={chat.stop}
      models={models}
      model={model}
      onModelChange={setModel}
      canAttach={attachments}
      accept={accept}
      maxFiles={maxFiles}
      maxSize={maxSize}
      onVoice={onVoice}
      say={say}
    />
  );

  return (
    <section
      aria-label={say('region')}
      data-slot="ai-chat"
      {...props}
      ref={(node) => {
        root.current = node;
        if (typeof props.ref === 'function') return props.ref(node);
        if (props.ref) props.ref.current = node;
      }}
      className={cn(
        'flex h-[40rem] w-full min-w-0 flex-col bg-background text-foreground',
        className,
      )}
    >
      <header className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b px-4">
        {header ?? <h2 className="truncate font-semibold text-sm">{say('title')}</h2>}
        {canClear ? (
          <Tooltip content={say('newChat')} side="bottom">
            <button
              type="button"
              aria-label={say('newChat')}
              aria-disabled={empty}
              onClick={() => {
                if (empty) return;
                chat.clear();
                setText('');
                setRound(round + 1);
                focusText();
              }}
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-disabled:opacity-40"
            >
              <SquarePen aria-hidden="true" className="size-4" />
            </button>
          </Tooltip>
        ) : null}
      </header>

      {empty ? (
        <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto px-4 py-6">
          <motion.div
            key={round}
            initial={still || round === 0 ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="w-full max-w-2xl"
          >
            <h3 className="text-balance text-center font-semibold text-2xl tracking-tight">
              {say('welcome')}
            </h3>
            {suggestions.length ? (
              <ul
                aria-label={say('suggestions')}
                className="mt-5 flex flex-wrap justify-center gap-2"
              >
                {suggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => {
                        chat.send(suggestion);
                        focusText();
                      }}
                      className="min-h-10 rounded-full border bg-card px-4 py-2 text-start text-sm transition-[background-color,scale] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.98] motion-reduce:transition-none"
                    >
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.div>
        </div>
      ) : (
        <MessageScroller
          busy={chat.busy}
          className="flex-1"
          contentClassName="mx-auto w-full max-w-2xl gap-7 px-4 py-6"
        >
          {chat.turns.map((turn, at) =>
            turn.from === 'user' ? (
              <Message key={turn.id} from="user" animateIn={chat.busy}>
                <MessageContent>
                  {turn.files?.length ? (
                    <Files files={turn.files} say={say} className="justify-end" />
                  ) : null}
                  <MessageBubble variant="solid">
                    <MessageBubbleContent className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                      {turn.text}
                    </MessageBubbleContent>
                  </MessageBubble>
                </MessageContent>
              </Message>
            ) : (
              <Reply
                key={turn.id}
                turn={turn}
                last={at === chat.turns.length - 1}
                busy={chat.busy}
                avatar={avatar}
                canRate={Boolean(onRate)}
                onRetry={() => {
                  chat.retry();
                  focusText();
                }}
                onRate={(rating) => {
                  chat.rate(turn.id, rating);
                  onRate?.(turn, rating);
                }}
                say={say}
              />
            ),
          )}
        </MessageScroller>
      )}
      <div className="mx-auto w-full max-w-2xl shrink-0 px-4 pb-4">
        {composer}
        {footer}
      </div>
    </section>
  );
}
