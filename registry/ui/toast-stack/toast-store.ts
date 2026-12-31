import { isValidElement, type ReactNode } from 'react';
import type {
  AnimatedToast,
  ToastContent,
  ToastInput,
  ToastOptions,
  ToastPromiseOptions,
  ToastStatus,
} from './types';

let seed = 0;
export const nextToastId = () => `toast-${Date.now().toString(36)}-${seed++}`;

export function upsertToast(
  list: AnimatedToast[],
  input: ToastInput,
  limit?: number,
): AnimatedToast[] {
  const id = input.id ?? nextToastId();
  const existing = list.find((toast) => toast.id === id);
  if (existing) {
    return list.map((toast) =>
      toast.id === id
        ? {
            ...toast,
            ...input,
            id,
            createdAt: input.duration === undefined ? toast.createdAt : Date.now(),
          }
        : toast,
    );
  }
  const next = [...list, { dismissible: true, ...input, id, createdAt: Date.now() }];
  return typeof limit === 'number' ? next.slice(-Math.max(1, limit)) : next;
}

type Settled<Data> = ToastPromiseOptions<Data>['success'];

async function resolveResult<Data>(
  result: Settled<Data> | ToastPromiseOptions<Data>['error'],
  value: Data,
): Promise<ToastOptions & { title?: ToastContent }> {
  const out =
    typeof result === 'function' ? await (result as (data: Data) => unknown)(value) : result;
  if (out && typeof out === 'object' && !isValidElement(out) && 'title' in out) {
    return out as ToastOptions & { title: ToastContent };
  }
  return { title: out as ReactNode };
}

export function trackPromise<Data>(
  promise: Promise<Data> | (() => Promise<Data>),
  options: ToastPromiseOptions<Data>,
  api: { upsert: (input: ToastInput) => string; dismiss: (id: string) => void },
) {
  const { loading, success, error, description, finally: onFinally, ...rest } = options;
  let id = rest.id;
  if (loading !== undefined) {
    id = api.upsert({
      ...rest,
      id,
      status: 'loading',
      title: loading,
      description: typeof description === 'function' ? undefined : description,
    });
  }

  const settle = async (status: ToastStatus, result: Settled<Data> | undefined, value: unknown) => {
    if (result === undefined) {
      if (id) api.dismiss(id);
      return;
    }
    const resolved = await resolveResult(result as Settled<unknown>, value);
    const desc =
      typeof description === 'function'
        ? await (description as (data: unknown) => ToastContent | Promise<ToastContent>)(value)
        : description;
    id = api.upsert({
      ...rest,
      id,
      status,
      description: desc,
      ...resolved,
      title: resolved.title ?? '',
    });
  };

  const run = Promise.resolve(typeof promise === 'function' ? promise() : promise);
  const done = run
    .then(
      async (value) => {
        if (typeof Response !== 'undefined' && value instanceof Response && !value.ok) {
          await settle('error', error as Settled<Data>, `HTTP error! status: ${value.status}`);
        } else if (value instanceof Error) {
          await settle('error', error as Settled<Data>, value);
        } else {
          await settle('success', success, value);
        }
      },
      (reason) => settle('error', error as Settled<Data>, reason),
    )
    .finally(() => onFinally?.());

  const unwrap = () => done.then(() => run);
  return { id, unwrap };
}

type Listener = () => void;
const EMPTY: AnimatedToast[] = [];
let toasts: AnimatedToast[] = EMPTY;
const listeners = new Set<Listener>();

function commit(next: AnimatedToast[]) {
  toasts = next;
  for (const listener of listeners) listener();
}

export const toastStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: () => toasts,
  getServerSnapshot: () => EMPTY,
  upsert(input: ToastInput) {
    const id = input.id ?? nextToastId();
    commit(upsertToast(toasts, { ...input, id }));
    return id;
  },
  dismiss(id?: string) {
    commit(id === undefined ? EMPTY : toasts.filter((toast) => toast.id !== id));
  },
};

const show = (status: ToastStatus) => (title: ToastContent, options?: ToastOptions) =>
  toastStore.upsert({ ...options, status, title });

export const toast = Object.assign(
  (title: ToastContent, options?: ToastOptions) =>
    toastStore.upsert({ status: 'neutral', ...options, title }),
  {
    message: show('neutral'),
    success: show('success'),
    info: show('info'),
    warning: show('warning'),
    error: show('error'),
    loading: show('loading'),
    promise: <Data>(
      promise: Promise<Data> | (() => Promise<Data>),
      options: ToastPromiseOptions<Data>,
    ) =>
      trackPromise(promise, options, {
        upsert: (input) => toastStore.upsert(input),
        dismiss: (id) => toastStore.dismiss(id),
      }),
    custom: (render: (id: string) => ReactNode, options?: ToastOptions) => {
      const id = options?.id ?? nextToastId();
      return toastStore.upsert({ ...options, id, title: '', status: 'neutral', jsx: render(id) });
    },
    dismiss: (id?: string) => toastStore.dismiss(id),
    getToasts: () => toastStore.getSnapshot(),
  },
);
