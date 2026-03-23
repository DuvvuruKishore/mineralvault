import type { Mineral, MineralDetail, PricePoint, TimeRange } from '@/interfaces/mineral';
import type { ApiResponse, PaginatedResponse } from '@/interfaces/api';
import { MOCK_MINERALS, getMockMineralDetail } from '@/lib/mockData';
import { logger } from '@/lib/logger';

const SIMULATED_DELAY_MS = 600;

function simulateNetworkDelay(min: number = SIMULATED_DELAY_MS, max: number = SIMULATED_DELAY_MS * 2): Promise<void> {
  const delay = min + Math.random() * (max - min);
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function wrapResponse<T>(data: T): ApiResponse<T> {
  return {
    data,
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

export class MineralAdapter {
  async fetchMinerals(params?: {
    category?: string;
    search?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortDir?: string;
  }): Promise<ApiResponse<PaginatedResponse<Mineral>>> {
    logger.info('MineralAdapter.fetchMinerals', params);
    await simulateNetworkDelay();

    let filtered = [...MOCK_MINERALS];

    if (params?.category && params.category !== 'all') {
      filtered = filtered.filter((m) => m.category === params.category);
    }

    if (params?.search) {
      const query = params.search.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.symbol.toLowerCase().includes(query) ||
          m.description.toLowerCase().includes(query),
      );
    }

    if (params?.sortBy) {
      filtered.sort((a, b) => {
        let comparison = 0;
        switch (params.sortBy) {
          case 'name': comparison = a.name.localeCompare(b.name); break;
          case 'price': comparison = a.currentPrice - b.currentPrice; break;
          case 'change': comparison = a.changePercent24h - b.changePercent24h; break;
          case 'volume': comparison = a.volume24h - b.volume24h; break;
          case 'marketCap': comparison = a.marketCap - b.marketCap; break;
          default: comparison = 0;
        }
        return params.sortDir === 'desc' ? -comparison : comparison;
      });
    }

    const page = params?.page || 1;
    const pageSize = params?.pageSize || 20;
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

  async fetchMineralById(id: string): Promise<ApiResponse<MineralDetail>> {
    logger.info(`MineralAdapter.fetchMineralById: ${id}`);
    await simulateNetworkDelay();

    const detail = getMockMineralDetail(id);
    if (!detail) {
      throw new Error(`Mineral not found: ${id}`);
    }

    return wrapResponse(detail);
  }

  async fetchPriceHistory(
    id: string,
    timeRange: TimeRange,
  ): Promise<ApiResponse<PricePoint[]>> {
    logger.info(`MineralAdapter.fetchPriceHistory: ${id} (${timeRange})`);
    await simulateNetworkDelay(400, 800);

    const detail = getMockMineralDetail(id);
    if (!detail) {
      throw new Error(`Mineral not found: ${id}`);
    }

    const dayMap: Record<TimeRange, number> = {
      '1D': 1, '1W': 7, '1M': 30, '3M': 90,
      '6M': 180, '1Y': 365, '5Y': 1825, 'ALL': 3650,
    };

    const days = dayMap[timeRange];
    const history = detail.priceHistory.slice(-days);

    return wrapResponse(history);
  }

  async fetchSparkline(id: string): Promise<ApiResponse<number[]>> {
    logger.info(`MineralAdapter.fetchSparkline: ${id}`);
    await simulateNetworkDelay(200, 400);

    const mineral = MOCK_MINERALS.find((m) => m.id === id);
    if (!mineral) {
      throw new Error(`Mineral not found: ${id}`);
    }

    return wrapResponse(mineral.sparklineData);
  }
}
