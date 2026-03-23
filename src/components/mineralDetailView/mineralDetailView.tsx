'use client';

import { useEffect, useState } from 'react';
import { useMineralStore } from '@/stores/useMineralStore';
import { useWatchlistStore } from '@/stores/useWatchlistStore';
import { PriceChart } from '@/components/priceChart/priceChart';
import { SupplyDemandChart } from '@/components/supplyDemandChart/supplyDemandChart';
import { NewsList } from '@/components/newsList/newsList';
import { TrendIndicator } from '@/components/trendIndicator/trendIndicator';
import { DetailPageSkeleton } from '@/components/skeleton/skeleton';
import { mineralDetailStyles as styles } from '@/styles/mineralCard';
import { commonStyles } from '@/styles/common';
import { MINERAL_CATEGORIES } from '@/constants/minerals';
import { formatPrice, formatLargeNumber, formatVolume } from '@/utils/formatters';
import type { TimeRange } from '@/interfaces/mineral';
import Link from 'next/link';

interface MineralDetailViewProps {
  mineralId: string;
}

export const MineralDetailView = ({ mineralId }: MineralDetailViewProps) => {
  const { selectedMineral, priceHistory, isDetailLoading, isPriceLoading, fetchMineralDetail, fetchPriceHistory } = useMineralStore();
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();
  const [activeTimeRange, setActiveTimeRange] = useState<TimeRange>('1M');
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  useEffect(() => {
    fetchMineralDetail(mineralId);
    fetchPriceHistory(mineralId, activeTimeRange);
  }, [mineralId, fetchMineralDetail, fetchPriceHistory, activeTimeRange]);

  useEffect(() => {
    setIsWatchlisted(isInWatchlist(mineralId));
  }, [mineralId, isInWatchlist]);

  const handleTimeRangeChange = (range: TimeRange) => {
    setActiveTimeRange(range);
  };

  const toggleWatchlist = () => {
    if (isWatchlisted) {
      removeItem(mineralId);
    } else {
      addItem(mineralId);
    }
    setIsWatchlisted(!isWatchlisted);
  };

  if (isDetailLoading || !selectedMineral) {
    return (
      <div className={commonStyles.container}>
        <div className="pt-8">
          <DetailPageSkeleton />
        </div>
      </div>
    );
  }

  const mineral = selectedMineral;
  const category = MINERAL_CATEGORIES[mineral.category];

  return (
    <div className={commonStyles.container}>
      <div className="pt-8 pb-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">Dashboard</Link>
          <span>/</span>
          <Link href="/minerals" className="hover:text-white transition-colors">Minerals</Link>
          <span>/</span>
          <span className="text-white">{mineral.name}</span>
        </div>

        <div className={styles.wrapper}>
          {/* Hero Section */}
          <div className={styles.heroSection}>
            <div className={styles.heroHeader}>
              <div className={styles.mineralInfo}>
                <div className={`${styles.mineralIcon} ${category.bgColor} ${category.color}`}>
                  {mineral.symbol}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className={styles.mineralName}>{mineral.name}</h1>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${category.bgColor} ${category.color}`}>
                      {category.label}
                    </span>
                  </div>
                  <p className={styles.mineralSymbol}>{mineral.symbol} · {mineral.chemicalFormula} · per {mineral.unit}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-3">
                <div className={styles.priceDisplay}>
                  <span className={styles.currentPrice}>{formatPrice(mineral.currentPrice)}</span>
                  <span className={styles.priceUnit}>/{mineral.unit}</span>
                </div>
                <div className={styles.changeDisplay}>
                  <TrendIndicator value={mineral.changePercent24h} size="lg" />
                  <span className="text-gray-500 text-sm ml-2">
                    ({mineral.change24h >= 0 ? '+' : ''}{formatPrice(Math.abs(mineral.change24h))})
                  </span>
                </div>
                <button
                  onClick={toggleWatchlist}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isWatchlisted
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-gray-700/50 text-gray-300 border border-gray-600 hover:border-amber-500/30 hover:text-amber-400'
                  }`}
                >
                  <svg className="w-4 h-4" fill={isWatchlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                  {isWatchlisted ? 'Watching' : 'Add to Watchlist'}
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>24h High</div>
                <div className={styles.statValue}>{formatPrice(mineral.high24h)}</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>24h Low</div>
                <div className={styles.statValue}>{formatPrice(mineral.low24h)}</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>52w High</div>
                <div className={styles.statValue}>{formatPrice(mineral.high52w)}</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statLabel}>52w Low</div>
                <div className={styles.statValue}>{formatPrice(mineral.low52w)}</div>
              </div>
            </div>
          </div>

          {/* Price Chart */}
          <PriceChart
            data={priceHistory}
            isLoading={isPriceLoading}
            onTimeRangeChange={handleTimeRangeChange}
            activeTimeRange={activeTimeRange}
          />

          {/* Info Grid */}
          <div className={styles.infoGrid}>
            {/* Properties */}
            <div className={styles.infoSection}>
              <h3 className={styles.infoSectionTitle}>Properties</h3>
              <div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Chemical Formula</span>
                  <span className={styles.propertyValue}>{mineral.chemicalFormula}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Crystal System</span>
                  <span className={styles.propertyValue}>{mineral.crystalSystem}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Hardness (Mohs)</span>
                  <span className={styles.propertyValue}>{mineral.hardness}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Density (g/cm³)</span>
                  <span className={styles.propertyValue}>{mineral.density}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Luster</span>
                  <span className={styles.propertyValue}>{mineral.luster}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Transparency</span>
                  <span className={styles.propertyValue}>{mineral.transparency}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Colors</span>
                  <div className={styles.tagList}>
                    {mineral.color.map((c) => (
                      <span key={c} className={styles.tag}>{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Market Data */}
            <div className={styles.infoSection}>
              <h3 className={styles.infoSectionTitle}>Market Data</h3>
              <div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Market Cap</span>
                  <span className={styles.propertyValue}>{formatLargeNumber(mineral.marketCap)}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>24h Volume</span>
                  <span className={styles.propertyValue}>{formatVolume(mineral.volume24h)}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Annual Production</span>
                  <span className={styles.propertyValue}>{mineral.supplyData.annualProduction.toLocaleString()} {mineral.unit}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Demand Growth (YoY)</span>
                  <span className="text-emerald-400 font-medium text-sm">+{mineral.demandData.yearOverYearGrowth}%</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Reserve Estimate</span>
                  <span className={styles.propertyValue}>{mineral.supplyData.reserveEstimate.toLocaleString()} {mineral.unit}</span>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Top Origins</span>
                  <div className={styles.tagList}>
                    {mineral.origin.slice(0, 3).map((o) => (
                      <span key={o} className={styles.tag}>{o}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>Primary Uses</span>
                  <div className={styles.tagList}>
                    {mineral.uses.slice(0, 3).map((u) => (
                      <span key={u} className={styles.tag}>{u}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supply & Demand Charts */}
          <div className={styles.infoGrid}>
            <div className={styles.infoSection}>
              <h3 className={styles.infoSectionTitle}>Supply by Region</h3>
              <SupplyDemandChart
                data={mineral.supplyData.topProducers.map((p) => ({ name: p.country, value: p.percentage }))}
                title="Top Producing Countries"
              />
            </div>
            <div className={styles.infoSection}>
              <h3 className={styles.infoSectionTitle}>Demand by Sector</h3>
              <SupplyDemandChart
                data={mineral.demandData.sectors.map((s) => ({ name: s.name, value: s.percentage }))}
                title="Industry Demand Distribution"
              />
            </div>
          </div>

          {/* Description */}
          <div className={styles.infoSection}>
            <h3 className={styles.infoSectionTitle}>About {mineral.name}</h3>
            <p className="text-gray-300 leading-relaxed">{mineral.description}</p>
          </div>

          {/* News */}
          <div className={styles.infoSection}>
            <h3 className={styles.infoSectionTitle}>Latest News</h3>
            <NewsList news={mineral.news} />
          </div>

          {/* Related Minerals */}
          <div className={styles.infoSection}>
            <h3 className={styles.infoSectionTitle}>Related Minerals</h3>
            <div className="flex flex-wrap gap-3">
              {mineral.relatedMinerals.map((relId) => (
                <Link
                  key={relId}
                  href={`/minerals/${relId}`}
                  className="px-4 py-2 rounded-xl bg-gray-700/30 text-gray-300 hover:bg-amber-500/10 hover:text-amber-400 border border-gray-700/50 hover:border-amber-500/30 transition-all text-sm font-medium capitalize"
                >
                  {relId.replace('-', ' ')}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
