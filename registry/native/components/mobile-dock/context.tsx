import { createContext, useContext } from 'react';
import type { IDockContext } from './types';

const DockContext = createContext<IDockContext | null>(null);
const ItemIndexContext = createContext<number>(-1);
const useDock = (): IDockContext => {
  const ctx = useContext(DockContext);
  if (!ctx) {
    throw new Error('Dock compound components must be rendered inside <Dock>.');
  }
  return ctx;
};
const useItemIndex = (): number => useContext(ItemIndexContext);

export { DockContext, ItemIndexContext, useDock, useItemIndex };
