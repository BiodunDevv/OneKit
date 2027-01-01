import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChatFile, ChatPart, ChatSend, ChatTurn } from './types';

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;

export function addPart(turn: ChatTurn, part: ChatPart): ChatTurn {
  if (part.type === 'text') return { ...turn, text: turn.text + part.text };
  if (part.type === 'sources') return { ...turn, sources: part.sources };
  const steps = turn.steps ?? [];
  const known = steps.some((step) => step.id === part.step.id);
  return {
    ...turn,
    steps: known
      ? steps.map((step) => (step.id === part.step.id ? part.step : step))
      : [...steps, part.step],
  };
}

const settle = (turn: ChatTurn, state: 'done' | 'stopped' | 'failed'): ChatTurn => ({
  ...turn,
  state,
  steps: turn.steps?.map((step) =>
    step.state === 'running' ? { ...step, state: state === 'done' ? 'done' : 'failed' } : step,
  ),
});

export interface UseAiChatOptions {
  onSend: ChatSend;
  defaultTurns?: ChatTurn[];
  model?: string;
  onTurnsChange?: (turns: ChatTurn[]) => void;
}

export function useAiChat({ onSend, defaultTurns = [], model, onTurnsChange }: UseAiChatOptions) {
  const [turns, setTurns] = useState(defaultTurns);
  const [busy, setBusy] = useState(false);
  const latest = useRef(turns);
  const running = useRef<AbortController | null>(null);

  const commit = useCallback(
    (next: ChatTurn[], tell = true) => {
      latest.current = next;
      setTurns(next);
      if (tell) onTurnsChange?.(next);
    },
    [onTurnsChange],
  );

  useEffect(
    () => () => {
      running.current?.abort();
      running.current = null;
    },
    [],
  );

  const ask = async (before: ChatTurn[], question: ChatTurn) => {
    running.current?.abort();
    const control = new AbortController();
    running.current = control;
    let reply: ChatTurn = { id: newId(), from: 'assistant', text: '', state: 'working' };
    let frame = 0;
    const current = () => running.current === control;
    const draw = () => {
      frame = 0;
      if (current()) commit([...before, question, reply], false);
    };

    commit([...before, question, reply]);
    setBusy(true);
    const stopped = new Promise<'stopped'>((resolve) => {
      control.signal.addEventListener('abort', () => resolve('stopped'), { once: true });
    });

    let end: 'done' | 'stopped' | 'failed' = 'done';
    try {
      const parts = onSend({
        text: question.text,
        files: question.files ?? [],
        model,
        turns: [...before, question],
        signal: control.signal,
      })[Symbol.asyncIterator]();
      while (true) {
        const next = parts.next();
        const result = await Promise.race([next, stopped]);
        if (result === 'stopped') {
          next.catch(() => {});
          void parts.return?.()?.catch(() => {});
          end = 'stopped';
          break;
        }
        if (result.done) break;
        reply = addPart(reply, result.value);
        if (!frame) frame = requestAnimationFrame(draw);
      }
    } catch {
      end = control.signal.aborted ? 'stopped' : 'failed';
    }
    if (frame) cancelAnimationFrame(frame);
    if (!current()) return;
    running.current = null;
    commit([...before, question, settle(reply, end)]);
    setBusy(false);
  };

  const send = (text: string, files: ChatFile[] = []) => {
    if (running.current) return;
    void ask(latest.current, { id: newId(), from: 'user', text, files });
  };

  const retry = () => {
    if (running.current) return;
    const at = latest.current.findLastIndex((turn) => turn.from === 'user');
    const question = latest.current[at];
    if (question) void ask(latest.current.slice(0, at), question);
  };

  const stop = () => running.current?.abort();

  const clear = () => {
    const was = running.current;
    running.current = null;
    was?.abort();
    setBusy(false);
    commit([]);
  };

  const rate = (id: string, rating: ChatTurn['rating']) =>
    commit(latest.current.map((turn) => (turn.id === id ? { ...turn, rating } : turn)));

  return { turns, busy, send, retry, stop, clear, rate };
}
