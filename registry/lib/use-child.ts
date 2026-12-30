import { use } from 'react';

type Lazy = { $$typeof: symbol; _payload: PromiseLike<unknown> };

const isLazy = (node: unknown): node is Lazy => {
  if (typeof node !== 'object' || node === null || !('_payload' in node)) return false;
  const { _payload: payload } = node;
  return typeof payload === 'object' && payload !== null && 'then' in payload;
};

/**
 * The element a server component passed as a child. React may send it as a lazy
 * reference, which `isValidElement` turns down, so read it before checking it.
 */
export function useChild<T>(node: T): T {
  let child: unknown = node;
  while (isLazy(child)) child = use(child._payload as Promise<unknown>);
  return child as T;
}
