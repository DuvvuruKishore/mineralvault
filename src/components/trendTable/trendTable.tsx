'use client';

import Link from 'next/link';
import { SIGNAL_COLORS, SIGNAL_LABELS } from '@/constants/minerals';
import { formatPrice, formatPercentage } from '@/utils/formatters';
import type { MarketTrend } from '@/interfaces/market';

interface TrendTableProps {
  trends: MarketTrend[];
  isLoading: boolean;
}

export const TrendTable = ({ trends, isLoading }: TrendTableProps) => {
  if (isLoading) {
    return (
      <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-6">
        <div className="animate-pulse space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-4 bg-gray-700/50 rounded" />
              <div className="flex-1 h-4 bg-gray-700/50 rounded" />
              <div className="w-20 h-4 bg-gray-700/50 rounded" />
              <div className="w-16 h-4 bg-gray-700/50 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700/50">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Mineral</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Signal</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">RSI</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">MA 50</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">MA 200</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Strength</th>
            </tr>
          </thead>
          <tbody>
            {trends.map((trend) => (
              <tr
                key={trend.mineralId}
                className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors"
              >
                <td className="px-6 py-4">
                  <Link href={`/minerals/${trend.mineralId}`} className="flex items-center gap-3 group">
                    <span className="text-white font-medium group-hover:text-amber-400 transition-colors">
                      {trend.name}
                    </span>
                    <span className="text-gray-500 text-xs">{trend.symbol}</span>
                  </Link>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${SIGNAL_COLORS[trend.signal]} bg-current/10`}>
                    <span className={SIGNAL_COLORS[trend.signal]}>{SIGNAL_LABELS[trend.signal]}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`text-sm font-medium ${
                    trend.rsi > 70 ? 'text-red-400' : trend.rsi < 30 ? 'text-emerald-400' : 'text-gray-300'
                  }`}>
                    {trend.rsi}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-gray-300 text-sm">
                  {formatPrice(trend.movingAverage50)}
                </td>
                <td className="px-6 py-4 text-right text-gray-300 text-sm">
                  {formatPrice(trend.movingAverage200)}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center gap-2 justify-end">
                    <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          trend.strength > 60 ? 'bg-emerald-400' : trend.strength > 40 ? 'bg-yellow-400' : 'bg-red-400'
                        }`}
                        style={{ width: `${trend.strength}%` }}
                      />
                    </div>
                    <span className="text-gray-400 text-xs w-8 text-right">{trend.strength}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
