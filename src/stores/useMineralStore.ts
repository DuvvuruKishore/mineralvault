import { create } from 'zustand';
import type { Mineral, MineralDetail, PricePoint, TimeRange } from '@/interfaces/mineral';
import type { PaginatedResponse } from '@/interfaces/api';
import { mineralService } from '@/lib/services/mineral/mineralService';

interface MineralState {
  minerals: Mineral[];
  totalCount: number;
  selectedMineral: MineralDetail | null;
  priceHistory: PricePoint[];
  isLoading: boolean;
  isDetailLoading: boolean;
  isPriceLoading: boolean;
  error: string | null;
  filters: {
    category: string;
    search: string;
    sortBy: string;
    sortDir: string;
    page: number;
  };

  fetchMinerals: () => Promise<void>;
  fetchMineralDetail: (id: string) => Promise<void>;
  fetchPriceHistory: (id: string, timeRange: TimeRange) => Promise<void>;
  setFilter: (key: string, value: string | number) => void;
  resetFilters: () => void;
}

const initialFilters = {
  category: 'all',
  search: '',
  sortBy: 'marketCap',
  sortDir: 'desc',
  page: 1,
};

export const useMineralStore = create<MineralState>((set, get) => ({
  minerals: [],
  totalCount: 0,
  selectedMineral: null,
  priceHistory: [],
  isLoading: true,
  isDetailLoading: false,
  isPriceLoading: false,
  error: null,
  filters: { ...initialFilters },

  fetchMinerals: async () => {
    set({ isLoading: true, error: null });
    try {
      const { filters } = get();
      const result: PaginatedResponse<Mineral> = await mineralService.getMinerals({
        category: filters.category,
        search: filters.search,
        sortBy: filters.sortBy,
        sortDir: filters.sortDir,
        page: filters.page,
      });
      set({ minerals: result.items, totalCount: result.totalCount, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch minerals', isLoading: false });
    }
  },

  fetchMineralDetail: async (id: string) => {
    set({ isDetailLoading: true, error: null });
    try {
      const detail = await mineralService.getMineralById(id);
      set({ selectedMineral: detail, isDetailLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch mineral details', isDetailLoading: false });
    }
  },

  fetchPriceHistory: async (id: string, timeRange: TimeRange) => {
    set({ isPriceLoading: true });
    try {
      const history = await mineralService.getPriceHistory(id, timeRange);
      set({ priceHistory: history, isPriceLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch price history', isPriceLoading: false });
    }
  },

  setFilter: (key: string, value: string | number) => {
    set((state) => ({
      filters: { ...state.filters, [key]: value, ...(key !== 'page' ? { page: 1 } : {}) },
    }));
  },

  resetFilters: () => {
    set({ filters: { ...initialFilters } });
  },
}));
