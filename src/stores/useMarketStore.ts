import { create } from 'zustand';
import type { MarketOverview, MarketTrend, InsightArticle } from '@/interfaces/market';
import type { PaginatedResponse } from '@/interfaces/api';
import { marketService } from '@/lib/services/market/marketService';

interface MarketState {
  overview: MarketOverview | null;
  trends: MarketTrend[];
  insights: InsightArticle[];
  insightsTotalCount: number;
  isOverviewLoading: boolean;
  isTrendsLoading: boolean;
  isInsightsLoading: boolean;
  error: string | null;

  fetchOverview: () => Promise<void>;
  fetchTrends: () => Promise<void>;
  fetchInsights: (params?: { category?: string; page?: number }) => Promise<void>;
}

export const useMarketStore = create<MarketState>((set) => ({
  overview: null,
  trends: [],
  insights: [],
  insightsTotalCount: 0,
  isOverviewLoading: true,
  isTrendsLoading: true,
  isInsightsLoading: true,
  error: null,

  fetchOverview: async () => {
    set({ isOverviewLoading: true, error: null });
    try {
      const overview = await marketService.getMarketOverview();
      set({ overview, isOverviewLoading: false });
    } catch {
      set({ error: 'Failed to fetch market overview', isOverviewLoading: false });
    }
  },

  fetchTrends: async () => {
    set({ isTrendsLoading: true, error: null });
    try {
      const trends = await marketService.getMarketTrends();
      set({ trends, isTrendsLoading: false });
    } catch {
      set({ error: 'Failed to fetch market trends', isTrendsLoading: false });
    }
  },

  fetchInsights: async (params?) => {
    set({ isInsightsLoading: true, error: null });
    try {
      const result: PaginatedResponse<InsightArticle> = await marketService.getInsights(params);
      set({ insights: result.items, insightsTotalCount: result.totalCount, isInsightsLoading: false });
    } catch {
      set({ error: 'Failed to fetch insights', isInsightsLoading: false });
    }
  },
}));
