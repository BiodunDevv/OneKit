export interface ChatFile {
  id: string;
  name: string;
  type: string;
  size: number;
  file?: File;
  url?: string;
}

export interface ChatSource {
  title: string;
  url: string;
}

export interface ChatStep {
  id: string;
  label: string;
  detail?: string;
  state: 'running' | 'done' | 'failed';
}

export type ChatPart =
  | { type: 'text'; text: string }
  | { type: 'step'; step: ChatStep }
  | { type: 'sources'; sources: ChatSource[] };

export type ChatRating = 'up' | 'down';

export interface ChatTurn {
  id: string;
  from: 'user' | 'assistant';
  text: string;
  files?: ChatFile[];
  steps?: ChatStep[];
  sources?: ChatSource[];
  state?: 'working' | 'done' | 'stopped' | 'failed';
  rating?: ChatRating;
}

export interface ChatRequest {
  text: string;
  files: ChatFile[];
  model?: string;
  turns: ChatTurn[];
  signal: AbortSignal;
}

export type ChatSend = (request: ChatRequest) => AsyncIterable<ChatPart>;
