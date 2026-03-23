'use client';

import Link from 'next/link';
import { mineralCardStyles as styles } from '@/styles/mineralCard';
import { MINERAL_CATEGORIES } from '@/constants/minerals';
import { SparklineChart } from '@/components/sparklineChart/sparklineChart';
import { TrendIndicator } from '@/components/trendIndicator/trendIndicator';
import { formatPrice, formatVolume } from '@/utils/formatters';
import type { Mineral } from '@/interfaces/mineral';

interface MineralCardProps {
  mineral: Mineral;
}

export const MineralCard = ({ mineral }: MineralCardProps) => {
  const category = MINERAL_CATEGORIES[mineral.category];
  const isPositive = mineral.changePercent24h >= 0;

  return (
    <Link href={`/minerals/${mineral.id}`}>
      <div className={styles.wrapper} data-testid={`mineral-card-${mineral.id}`}>
        <div className={styles.header}>
          <div className="flex items-center">
            <div className={`${styles.symbolBadge} ${category.bgColor} ${category.color}`}>
              {mineral.symbol}
            </div>
            <div className={styles.nameSection}>
              <div className={styles.name}>{mineral.name}</div>
              <div className={styles.symbol}>{mineral.symbol} / {mineral.unit.toUpperCase()}</div>
            </div>
          </div>
          <div className={styles.priceSection}>
            <div className={styles.price}>{formatPrice(mineral.currentPrice)}</div>
            <div className={styles.unit}>per {mineral.unit}</div>
          </div>
        </div>

        <div className={styles.changeSection}>
          <TrendIndicator value={mineral.changePercent24h} size="sm" />
          <div className={styles.sparklineContainer}>
            <SparklineChart data={mineral.sparklineData} positive={isPositive} />
          </div>
        </div>

        <div className={styles.statsRow}>
          <div>
            <div className={styles.statLabel}>24h Vol</div>
            <div className={styles.statValue}>{formatVolume(mineral.volume24h)}</div>
          </div>
          <div className="text-right">
            <div className={styles.statLabel}>24h Range</div>
            <div className={styles.statValue}>
              {formatPrice(mineral.low24h)} - {formatPrice(mineral.high24h)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
