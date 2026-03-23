import type { MineralCategory } from '@/interfaces/mineral';

export const MINERAL_CATEGORIES: Record<MineralCategory, { label: string; color: string; bgColor: string }> = {
  'precious-metal': { label: 'Precious Metal', color: 'text-yellow-400', bgColor: 'bg-yellow-400/10' },
  'base-metal': { label: 'Base Metal', color: 'text-blue-400', bgColor: 'bg-blue-400/10' },
  'rare-earth': { label: 'Rare Earth', color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  'gemstone': { label: 'Gemstone', color: 'text-pink-400', bgColor: 'bg-pink-400/10' },
  'industrial': { label: 'Industrial', color: 'text-gray-400', bgColor: 'bg-gray-400/10' },
  'energy': { label: 'Energy', color: 'text-green-400', bgColor: 'bg-green-400/10' },
};

export const TIME_RANGES = [
  { label: '1D', value: '1D' },
  { label: '1W', value: '1W' },
  { label: '1M', value: '1M' },
  { label: '3M', value: '3M' },
  { label: '6M', value: '6M' },
  { label: '1Y', value: '1Y' },
  { label: '5Y', value: '5Y' },
  { label: 'ALL', value: 'ALL' },
] as const;

export const SIGNAL_COLORS: Record<string, string> = {
  'strong-buy': 'text-emerald-400',
  'buy': 'text-green-400',
  'hold': 'text-yellow-400',
  'sell': 'text-orange-400',
  'strong-sell': 'text-red-400',
};

export const SIGNAL_LABELS: Record<string, string> = {
  'strong-buy': 'Strong Buy',
  'buy': 'Buy',
  'hold': 'Hold',
  'sell': 'Sell',
  'strong-sell': 'Strong Sell',
};
