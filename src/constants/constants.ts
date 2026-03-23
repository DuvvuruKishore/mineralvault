export const EMPTY_STRING = '';
export const DEFAULT_CURRENCY = 'USD';
export const DEFAULT_UNIT = 'oz';
export const PRICE_UPDATE_INTERVAL = 30000; // 30 seconds
export const SPARKLINE_POINTS = 24;
export const DEFAULT_PAGE_SIZE = 20;
export const DEBOUNCE_DELAY = 300;
export const ANIMATION_DURATION = 500;

export const APP_NAME = 'MineralVault';
export const APP_DESCRIPTION = 'Real-time mineral price tracking, market insights, and trend analysis';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mineralvault.com';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';

export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/', icon: 'dashboard' },
  { label: 'Minerals', href: '/minerals', icon: 'minerals' },
  { label: 'Insights', href: '/insights', icon: 'insights' },
  { label: 'Watchlist', href: '/watchlist', icon: 'watchlist' },
  { label: 'Compare', href: '/compare', icon: 'compare' },
] as const;
