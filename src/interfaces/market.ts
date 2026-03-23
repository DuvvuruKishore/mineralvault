export interface MarketOverview {
  totalMarketCap: number;
  totalVolume24h: number;
  topGainer: MarketMover;
  topLoser: MarketMover;
  marketSentiment: 'bullish' | 'bearish' | 'neutral';
  trendingMinerals: string[];
  lastUpdated: string;
}

export interface MarketMover {
  mineralId: string;
  name: string;
  symbol: string;
  changePercent: number;
}

export interface InsightArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'analysis' | 'forecast' | 'report' | 'news';
  author: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  imageUrl: string;
}

export interface MarketTrend {
  mineralId: string;
  name: string;
  symbol: string;
  trend: 'up' | 'down' | 'stable';
  strength: number;
  signal: 'strong-buy' | 'buy' | 'hold' | 'sell' | 'strong-sell';
  rsi: number;
  movingAverage50: number;
  movingAverage200: number;
}
