import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { WatchlistItem } from '@/interfaces/watchlist';

interface WatchlistState {
  items: WatchlistItem[];
  addItem: (mineralId: string) => void;
  removeItem: (mineralId: string) => void;
  isInWatchlist: (mineralId: string) => boolean;
  setAlert: (mineralId: string, price: number, direction: 'above' | 'below') => void;
  setNote: (mineralId: string, notes: string) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (mineralId: string) => {
        const { items } = get();
        if (items.some((i) => i.mineralId === mineralId)) return;
        set({
          items: [...items, { mineralId, addedAt: new Date().toISOString() }],
        });
      },

      removeItem: (mineralId: string) => {
        set({ items: get().items.filter((i) => i.mineralId !== mineralId) });
      },

      isInWatchlist: (mineralId: string) => {
        return get().items.some((i) => i.mineralId === mineralId);
      },

      setAlert: (mineralId: string, price: number, direction: 'above' | 'below') => {
        set({
          items: get().items.map((i) =>
            i.mineralId === mineralId ? { ...i, alertPrice: price, alertDirection: direction } : i,
          ),
        });
      },

      setNote: (mineralId: string, notes: string) => {
        set({
          items: get().items.map((i) =>
            i.mineralId === mineralId ? { ...i, notes } : i,
          ),
        });
      },
    }),
    {
      name: 'mineralvault-watchlist',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage;
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    },
  ),
);
