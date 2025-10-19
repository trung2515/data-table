import { selector } from 'recoil';
import { allRowsState, visibleCountState } from './atoms';
import type { TRow } from '../types/row';

export const visibleRowsSelector = selector<TRow[]>({
  key: 'visibleRows',
  get: ({ get }) => {
    const all = get(allRowsState);
    const count = get(visibleCountState);
    return all.slice(0, count);
  },
});

export const hasMoreSelector = selector<boolean>({
  key: 'hasMore',
  get: ({ get }) => {
    const all = get(allRowsState);
    const count = get(visibleCountState);
    return count < all.length;
  },
});
