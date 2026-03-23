import type { Mineral, MineralDetail, PricePoint, TimeRange } from '@/interfaces/mineral';
import type { PaginatedResponse } from '@/interfaces/api';
import { MineralAdapter } from './mineralAdapter';
import { logger } from '@/lib/logger';

export class MineralService {
  private adapter: MineralAdapter;

  constructor() {
    this.adapter = new MineralAdapter();
  }

  async getMinerals(params?: {
    category?: string;
    search?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortDir?: string;
  }): Promise<PaginatedResponse<Mineral>> {
    logger.info('MineralService.getMinerals', params);
    const response = await this.adapter.fetchMinerals(params);
    return response.data;
  }

  async getMineralById(id: string): Promise<MineralDetail> {
    logger.info(`MineralService.getMineralById: ${id}`);
    const response = await this.adapter.fetchMineralById(id);
    return response.data;
  }

  async getPriceHistory(id: string, timeRange: TimeRange): Promise<PricePoint[]> {
    logger.info(`MineralService.getPriceHistory: ${id} (${timeRange})`);
    const response = await this.adapter.fetchPriceHistory(id, timeRange);
    return response.data;
  }

  async getSparkline(id: string): Promise<number[]> {
    logger.info(`MineralService.getSparkline: ${id}`);
    const response = await this.adapter.fetchSparkline(id);
    return response.data;
  }
}

export const mineralService = new MineralService();
