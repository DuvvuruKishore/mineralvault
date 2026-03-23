import type { MarketOverview, InsightArticle, MarketTrend } from '@/interfaces/market';
import type { ApiResponse, PaginatedResponse } from '@/interfaces/api';
import { MOCK_MARKET_OVERVIEW, MOCK_INSIGHTS, MOCK_MARKET_TRENDS } from '@/lib/mockData';
import { logger } from '@/lib/logger';

const SIMULATED_DELAY_MS = 500;

function simulateNetworkDelay(min: number = SIMULATED_DELAY_MS, max: number = SIMULATED_DELAY_MS * 2): Promise<void> {
  const delay = min + Math.random() * (max - min);
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function wrapResponse<T>(data: T): ApiResponse<T> {
  return { data, status: 200, timestamp: new Date().toISOString() };
}

export class MarketAdapter {
  async fetchMarketOverview(): Promise<ApiResponse<MarketOverview>> {
    logger.info('MarketAdapter.fetchMarketOverview');
    await simulateNetworkDelay();
    return wrapResponse(MOCK_MARKET_OVERVIEW);
  }

  async fetchInsights(params?: {
    category?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ApiResponse<PaginatedResponse<InsightArticle>>> {
    logger.info('MarketAdapter.fetchInsights', params);
    await simulateNetworkDelay();

    let filtered = [...MOCK_INSIGHTS];
    if (params?.category && params.category !== 'all') {
      filtered = filtered.filter((i) => i.category === params.category);
    }

    const page = params?.page || 1;
    const pageSize = params?.pageSize || 10;
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return wrapResponse({
      items,
      totalCount: filtered.length,
      page,
      pageSize,
      hasMore: start + pageSize < filtered.length,
    });
  }

  async fetchMarketTrends(): Promise<ApiResponse<MarketTrend[]>> {
    logger.info('MarketAdapter.fetchMarketTrends');
    await simulateNetworkDelay();
    return wrapResponse(MOCK_MARKET_TRENDS);
  }
}
