'use client';

import { MOCK_MINERALS } from '@/lib/mockData';
import { formatPrice, formatPercentage } from '@/utils/formatters';
import { dashboardStyles as styles } from '@/styles/dashboard';

export const MarketTicker = () => {
  const tickerItems = [...MOCK_MINERALS, ...MOCK_MINERALS];

  return (
    <div className={styles.tickerBar}>
      <div className="flex overflow-hidden">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          {tickerItems.map((mineral, idx) => (
            <div key={`${mineral.id}-${idx}`} className={styles.tickerItem}>
              <span className={styles.tickerSymbol}>{mineral.symbol}</span>
              <span className={styles.tickerPrice}>{formatPrice(mineral.currentPrice)}</span>
              <span
                className={`${styles.tickerChange} ${
                  mineral.changePercent24h >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {formatPercentage(mineral.changePercent24h)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
