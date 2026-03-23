export interface Mineral {
  id: string;
  name: string;
  symbol: string;
  category: MineralCategory;
  description: string;
  imageUrl: string;
  currentPrice: number;
  previousClose: number;
  currency: string;
  unit: string;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  high52w: number;
  low52w: number;
  volume24h: number;
  marketCap: number;
  lastUpdated: string;
  sparklineData: number[];
}

export interface MineralDetail extends Mineral {
  origin: string[];
  uses: string[];
  hardness: number;
  density: number;
  chemicalFormula: string;
  crystalSystem: string;
  color: string[];
  luster: string;
  streak: string;
  transparency: string;
  priceHistory: PricePoint[];
  relatedMinerals: string[];
  supplyData: SupplyData;
  demandData: DemandData;
  news: MineralNews[];
}

export interface PricePoint {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SupplyData {
  totalSupply: number;
  annualProduction: number;
  topProducers: Producer[];
  reserveEstimate: number;
}

export interface Producer {
  country: string;
  percentage: number;
}

export interface DemandData {
  totalDemand: number;
  sectors: DemandSector[];
  yearOverYearGrowth: number;
}

export interface DemandSector {
  name: string;
  percentage: number;
}

export interface MineralNews {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  url: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
}

export type MineralCategory =
  | 'precious-metal'
  | 'base-metal'
  | 'rare-earth'
  | 'gemstone'
  | 'industrial'
  | 'energy';

export type TimeRange = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'ALL';

export type SortField = 'name' | 'price' | 'change' | 'volume' | 'marketCap';
export type SortDirection = 'asc' | 'desc';
