import type { MarketOverview, InsightArticle, MarketTrend } from '@/interfaces/market';
import type { PaginatedResponse } from '@/interfaces/api';
import { MarketAdapter } from './marketAdapter';
import { logger } from '@/lib/logger';

export class MarketService {
  private adapter: MarketAdapter;

  constructor() {
    this.adapter = new MarketAdapter();
  }

  async getMarketOverview(): Promise<MarketOverview> {
    logger.info('MarketService.getMarketOverview');
    const response = await this.adapter.fetchMarketOverview();
    return response.data;
  }

  async getInsights(params?: {
    category?: string;
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<InsightArticle>> {
    logger.info('MarketService.getInsights', params);
    const response = await this.adapter.fetchInsights(params);
    return response.data;
  }

  async getMarketTrends(): Promise<MarketTrend[]> {
    logger.info('MarketService.getMarketTrends');
    const response = await this.adapter.fetchMarketTrends();
    return response.data;
  }
}

export const marketService = new MarketService();
