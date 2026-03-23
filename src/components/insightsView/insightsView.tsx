'use client';

import { useEffect } from 'react';
import { useMarketStore } from '@/stores/useMarketStore';
import { InsightCard } from '@/components/insightCard/insightCard';
import { TrendTable } from '@/components/trendTable/trendTable';
import { commonStyles } from '@/styles/common';
import { dashboardStyles as styles } from '@/styles/dashboard';

export const InsightsView = () => {
  const { insights, trends, isInsightsLoading, isTrendsLoading, fetchInsights, fetchTrends } = useMarketStore();

  useEffect(() => {
    fetchInsights();
    fetchTrends();
  }, [fetchInsights, fetchTrends]);

  return (
    <div className={commonStyles.container}>
      <div className="pt-8 pb-6">
        <h1 className="text-4xl font-bold text-white mb-3">
          Market <span className={commonStyles.gradientText}>Insights</span>
        </h1>
        <p className="text-gray-400 text-lg">Expert analysis, forecasts, and market intelligence</p>
      </div>

      {/* Market Signals */}
      <div className="mb-10">
        <h2 className={`${styles.sectionTitle} mb-4`}>Technical Signals</h2>
        <TrendTable trends={trends} isLoading={isTrendsLoading} />
      </div>

      {/* Articles Grid */}
      <div className="mb-10">
        <h2 className={`${styles.sectionTitle} mb-4`}>Latest Research & Analysis</h2>
        {isInsightsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-5 animate-pulse">
                <div className="h-40 bg-gray-700/50 rounded-xl mb-4" />
                <div className="h-4 bg-gray-700/50 rounded mb-2 w-3/4" />
                <div className="h-3 bg-gray-700/50 rounded w-full" />
                <div className="h-3 bg-gray-700/50 rounded w-2/3 mt-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insights.map((article) => (
              <InsightCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
