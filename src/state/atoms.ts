import { atom } from 'recoil';
import type { TRow } from '../types/row';

export const allRowsState = atom<TRow[]>({
  key: 'allRows',
  default: [],
});

export const statusState = atom<'idle' | 'loading' | 'error' | 'done'>({
  key: 'status',
  default: 'idle',
});

export const pageSizeState = atom<number>({
  key: 'pageSize',
  default: 100,
});

export const visibleCountState = atom<number>({
  key: 'visibleCount',
  default: 100,
});
