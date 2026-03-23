export interface WatchlistItem {
  mineralId: string;
  addedAt: string;
  alertPrice?: number;
  alertDirection?: 'above' | 'below';
  notes?: string;
}

export interface Watchlist {
  items: WatchlistItem[];
  lastModified: string;
}
