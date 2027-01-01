'use client';

import {
  Check,
  ChevronDown,
  Folder,
  GitBranch,
  PanelLeft,
  PanelRight,
  Search,
  SquarePen,
} from 'lucide-react';
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Drawer } from '@/registry/ui/drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';
import { Tooltip } from '@/registry/ui/tooltip';
import { AiChat, type AiChatProps } from './chat';
import { aiChatMessages } from './messages';
import type { ChatPart, ChatRequest, ChatTurn } from './types';
import { type ChangedFile, WorkspacePanel } from './workspace-panel';

export interface WorkspaceChat {
  id: string;
  title: string;
  project: string;
  turns: ChatTurn[];
}

export interface WorkspaceRequest extends ChatRequest {
  chat: string;
  mode?: string;
}

export interface AiChatWorkspaceProps
  extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'onChange'>,
    Pick<
      AiChatProps,
      | 'onVoice'
      | 'onRate'
      | 'suggestions'
      | 'models'
      | 'defaultModel'
      | 'avatar'
      | 'attachments'
      | 'accept'
      | 'maxFiles'
      | 'maxSize'
      | 'labels'
    > {
  onSend: (request: WorkspaceRequest) => AsyncIterable<ChatPart>;
  defaultChats?: WorkspaceChat[];
  onChatsChange?: (chats: WorkspaceChat[]) => void;
  project?: string;
  changes?: ChangedFile[];
  preview?: ReactNode;
  panelAction?: ReactNode;
  branch?: string;
  modes?: { value: string; label: string }[];
  memory?: { used: number; total: number };
  sidebarFooter?: ReactNode;
}

const WIDE = 1080;
const MEDIUM = 720;
const ICON =
  'grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&_svg]:size-4';
const useBrowserLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const short = (value: number) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
const isWorking = (chat?: WorkspaceChat) => chat?.turns.at(-1)?.state === 'working';

export function AiChatWorkspace({
  onSend,
  defaultChats = [],
  onChatsChange,
  project = 'Project',
  changes = [],
  preview,
  panelAction,
  branch,
  modes = [],
  memory,
  sidebarFooter,
  labels,
  onVoice,
  onRate,
  suggestions,
  models,
  defaultModel,
  avatar,
  attachments,
  accept,
  maxFiles,
  maxSize,
  className,
  ...props
}: AiChatWorkspaceProps) {
  const say = useMessages('aiChat', aiChatMessages, labels);
  const root = useRef<HTMLDivElement>(null);
  const [chats, setChats] = useState(defaultChats);
  const latest = useRef(chats);
  const [open, setOpen] = useState(defaultChats[0]?.id ?? 'chat-1');
  const shown = useRef(open);
  const [alive, setAlive] = useState<string[]>([open]);
  const [unread, setUnread] = useState<ReadonlySet<string>>(new Set());
  const next = useRef(1);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState(modes[0]?.value);
  const [width, setWidth] = useState(WIDE);
  const [list, setList] = useState(true);
  const [side, setSide] = useState(true);
  const [sheet, setSheet] = useState<'list' | 'side' | null>(null);

  useBrowserLayout(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => element.clientWidth && setWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const listFits = width >= MEDIUM;
  const sideFits = width >= WIDE;
  useEffect(() => {
    setSheet((now) => ((now === 'list' && listFits) || (now === 'side' && sideFits) ? null : now));
  }, [listFits, sideFits]);

  const show = (id: string) => {
    shown.current = id;
    setOpen(id);
    setAlive((before) => (before.includes(id) ? before : [...before, id]));
    setUnread((before) => {
      const after = new Set(before);
      after.delete(id);
      return after;
    });
    setSheet(null);
    requestAnimationFrame(() =>
      root.current?.querySelector<HTMLElement>('[data-open=true] textarea')?.focus(),
    );
  };

  const startNew = () => {
    const blank = alive.find((id) => !latest.current.some((chat) => chat.id === id));
    if (blank) return show(blank);
    let id = '';
    do id = `chat-${++next.current}`;
    while (latest.current.some((chat) => chat.id === id));
    show(id);
  };

  const keep = (id: string, turns: ChatTurn[]) => {
    const known = latest.current.find((chat) => chat.id === id);
    const title = known?.title ?? (turns[0]?.text.trim().split('\n')[0] || say('untitled'));
    const chat = { id, title, project: known?.project ?? project, turns };
    const after = known
      ? latest.current.map((one) => (one.id === id ? chat : one))
      : [chat, ...latest.current];
    if (isWorking(known) && !isWorking(chat) && shown.current !== id)
      setUnread((before) => new Set(before).add(id));
    latest.current = after;
    setChats(after);
    onChatsChange?.(after);
  };

  const found = chats.filter((chat) =>
    chat.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const groups = [...new Set(found.map((chat) => chat.project))];
  const listOpen = listFits ? list : sheet === 'list';
  const sideOpen = sideFits ? side : sheet === 'side';

  const sidebar = (
    <nav aria-label={say('chats')} className="flex h-full min-h-0 w-full flex-col">
      <div className="shrink-0 space-y-2 p-3">
        <button
          type="button"
          onClick={startNew}
          className="flex min-h-10 w-full items-center gap-2.5 rounded-xl border bg-card px-3 font-medium text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <SquarePen aria-hidden="true" className="size-4" />
          {say('newChat')}
        </button>
        <label className="flex h-10 items-center gap-2.5 rounded-xl px-3 text-muted-foreground transition-colors focus-within:outline-2 focus-within:outline-ring hover:bg-muted">
          <Search aria-hidden="true" className="size-4 shrink-0" />
          <input
            type="search"
            value={query}
            aria-label={say('searchChats')}
            placeholder={say('searchChats')}
            onChange={(event) => setQuery(event.currentTarget.value)}
            className="w-full min-w-0 bg-transparent text-foreground text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {groups.map((name) => (
          <section key={name} aria-label={name} className="mb-4">
            <h2 className="flex items-center gap-2 px-3 py-1.5 font-medium text-muted-foreground text-xs">
              <Folder aria-hidden="true" className="size-3.5" />
              <span className="truncate">{name}</span>
            </h2>
            <ul>
              {found
                .filter((chat) => chat.project === name)
                .map((chat) => (
                  <li key={chat.id}>
                    <button
                      type="button"
                      aria-current={chat.id === open ? 'page' : undefined}
                      onClick={() => show(chat.id)}
                      className="flex min-h-9 w-full items-center gap-2 rounded-xl px-3 text-start text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-muted aria-[current=page]:font-medium"
                    >
                      <span className="min-w-0 flex-1 truncate">{chat.title}</span>
                      {isWorking(chat) ? (
                        <>
                          <i
                            aria-hidden="true"
                            className="size-3 shrink-0 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-primary motion-reduce:animate-none"
                          />
                          <span className="sr-only">{say('working')}</span>
                        </>
                      ) : unread.has(chat.id) ? (
                        <>
                          <i
                            aria-hidden="true"
                            className="size-2 shrink-0 rounded-full bg-primary"
                          />
                          <span className="sr-only">{say('unread')}</span>
                        </>
                      ) : null}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
        {query && !found.length ? (
          <p className="px-3 py-2 text-muted-foreground text-sm">{say('noChats')}</p>
        ) : null}
      </div>
      {sidebarFooter ? <div className="shrink-0 border-t p-3">{sidebarFooter}</div> : null}
    </nav>
  );
  const panel = (
    <WorkspacePanel changes={changes} preview={preview} action={panelAction} say={say} />
  );
  const modeName = modes.find((one) => one.value === mode)?.label ?? '';
  const share = memory ? Math.min(1, memory.used / Math.max(1, memory.total)) : 0;

  const status =
    branch || modes.length || memory ? (
      <div className="mt-2 flex min-h-8 items-center gap-3 px-2 text-muted-foreground text-xs">
        {modes.length ? (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button
                type="button"
                aria-label={say('mode', { name: modeName })}
                className="inline-flex min-h-8 items-center gap-1 rounded-full px-2 font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                {modeName}
                <ChevronDown aria-hidden="true" className="size-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top">
              {modes.map((one) => (
                <DropdownMenuItem key={one.value} onSelect={() => setMode(one.value)}>
                  <span className="flex-1">{one.label}</span>
                  {one.value === mode ? <Check aria-hidden="true" className="size-4" /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
        {branch ? (
          <span className="flex min-w-0 items-center gap-1.5">
            <GitBranch aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="sr-only">{say('branch')}</span>
            <span className="truncate">{branch}</span>
          </span>
        ) : null}
        {memory ? (
          <span
            role="img"
            aria-label={say('context', { used: short(memory.used), total: short(memory.total) })}
            className="ms-auto flex shrink-0 items-center gap-1.5 tabular-nums"
          >
            <svg viewBox="0 0 16 16" className="-rotate-90 size-4" aria-hidden="true">
              <circle cx="8" cy="8" r="6" fill="none" strokeWidth="2.5" className="stroke-border" />
              <circle
                cx="8"
                cy="8"
                r="6"
                fill="none"
                strokeWidth="2.5"
                pathLength={1}
                strokeDasharray={`${share} 1`}
                className={share > 0.85 ? 'stroke-destructive' : 'stroke-primary'}
              />
            </svg>
            <span aria-hidden="true">
              {short(memory.used)} / {short(memory.total)}
            </span>
          </span>
        ) : null}
      </div>
    ) : undefined;

  return (
    <div
      data-slot="ai-chat-workspace"
      {...props}
      ref={(node) => {
        root.current = node;
        if (typeof props.ref === 'function') return props.ref(node);
        if (props.ref) props.ref.current = node;
      }}
      className={cn(
        'flex h-[44rem] w-full min-w-0 overflow-hidden bg-background text-foreground',
        className,
      )}
    >
      {listFits && list ? (
        <aside className="w-64 shrink-0 border-e bg-muted/30">{sidebar}</aside>
      ) : null}
      <div className="relative min-w-0 flex-1">
        {alive.map((id) => {
          const chat = chats.find((one) => one.id === id);
          return (
            <div key={id} hidden={id !== open} data-open={id === open} className="h-full">
              <AiChat
                aria-label={chat?.title ?? say('untitled')}
                onSend={(request) => onSend({ ...request, chat: id, mode })}
                defaultTurns={chat?.turns}
                onTurnsChange={(turns) => keep(id, turns)}
                onVoice={onVoice}
                onRate={onRate}
                suggestions={suggestions}
                models={models}
                defaultModel={defaultModel}
                avatar={avatar}
                attachments={attachments}
                accept={accept}
                maxFiles={maxFiles}
                maxSize={maxSize}
                labels={labels}
                canClear={false}
                className="h-full"
                header={
                  <>
                    <Tooltip content={say(listOpen ? 'hideChats' : 'showChats')} side="bottom">
                      <button
                        type="button"
                        aria-label={say(listOpen ? 'hideChats' : 'showChats')}
                        aria-expanded={listOpen}
                        onClick={() => (listFits ? setList(!list) : setSheet('list'))}
                        className={ICON}
                      >
                        <PanelLeft aria-hidden="true" />
                      </button>
                    </Tooltip>
                    <h2 className="min-w-0 flex-1 truncate font-semibold text-sm">
                      {chat?.title ?? say('untitled')}
                    </h2>
                    <Tooltip content={say(sideOpen ? 'hidePanel' : 'showPanel')} side="bottom">
                      <button
                        type="button"
                        aria-label={say(sideOpen ? 'hidePanel' : 'showPanel')}
                        aria-expanded={sideOpen}
                        onClick={() => (sideFits ? setSide(!side) : setSheet('side'))}
                        className={ICON}
                      >
                        <PanelRight aria-hidden="true" />
                      </button>
                    </Tooltip>
                  </>
                }
                footer={status}
              />
            </div>
          );
        })}
      </div>
      {sideFits && side ? (
        <aside aria-label={say('panel')} className="w-[25rem] shrink-0 border-s">
          {panel}
        </aside>
      ) : null}
      <Drawer
        open={sheet === 'list'}
        onOpenChange={() => setSheet(null)}
        side="left"
        ariaLabel={say('chats')}
      >
        {sidebar}
      </Drawer>
      <Drawer
        open={sheet === 'side'}
        onOpenChange={() => setSheet(null)}
        ariaLabel={say('panel')}
        className="w-[28rem] max-w-[92vw]"
      >
        {panel}
      </Drawer>
    </div>
  );
}
