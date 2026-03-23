import Link from 'next/link';
import {
  MOCK_MINERALS,
  MOCK_MARKET_OVERVIEW,
  MOCK_MARKET_TRENDS,
  MOCK_INSIGHTS,
} from '@/lib/mockData';
import { MarketTicker } from '@/components/marketTicker/marketTicker';
import { commonStyles } from '@/styles/common';
import { dashboardStyles as ds } from '@/styles/dashboard';
import {
  formatLargeNumber,
  formatPrice,
  formatPercentage,
  formatVolume,
  getRelativeTime,
} from '@/utils/formatters';
import { SIGNAL_COLORS, SIGNAL_LABELS } from '@/constants/minerals';

/* ─── pre-compute at module level (runs once on server) ────── */
const overview = MOCK_MARKET_OVERVIEW;
const minerals = MOCK_MINERALS;
const trends = MOCK_MARKET_TRENDS;
const insights = MOCK_INSIGHTS;

const gainers = [...minerals]
  .filter((m) => m.changePercent24h > 0)
  .sort((a, b) => b.changePercent24h - a.changePercent24h)
  .slice(0, 5);

const losers = [...minerals]
  .filter((m) => m.changePercent24h < 0)
  .sort((a, b) => a.changePercent24h - b.changePercent24h)
  .slice(0, 5);

const volumeLeaders = [...minerals]
  .sort((a, b) => b.volume24h - a.volume24h)
  .slice(0, 5);

const maxVol = volumeLeaders[0]?.volume24h ?? 1;

export default function Home() {
  return (
    <>
      <MarketTicker />

      <div className={commonStyles.container}>
        {/* ── Hero ── */}
        <div className="pt-8 pb-4">
          <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">
            Dashboard
          </p>
          <h1 className="text-4xl font-bold text-white mb-3">
            Market <span className={commonStyles.gradientText}>Overview</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Track mineral prices, trends, and insights in real-time
          </p>
        </div>

        {/* ── Overview Cards ── */}
        <div className={ds.grid}>
          <div className={ds.overviewCard}>
            <p className={ds.overviewLabel}>Total Market Cap</p>
            <p className={ds.overviewValue}>{formatLargeNumber(overview.totalMarketCap)}</p>
            <p className={ds.overviewSubtext}>Across all tracked minerals</p>
          </div>
          <div className={ds.overviewCard}>
            <p className={ds.overviewLabel}>24h Volume</p>
            <p className={ds.overviewValue}>{formatLargeNumber(overview.totalVolume24h)}</p>
            <p className={ds.overviewSubtext}>Global trading volume</p>
          </div>
          <div className={ds.overviewCard}>
            <p className={ds.overviewLabel}>Top Gainer</p>
            <p className="text-2xl font-bold text-emerald-400 mt-2">
              {overview.topGainer.symbol}{' '}
              <span className="text-sm">+{overview.topGainer.changePercent.toFixed(2)}%</span>
            </p>
            <p className={ds.overviewSubtext}>{overview.topGainer.name}</p>
          </div>
          <div className={ds.overviewCard}>
            <p className={ds.overviewLabel}>Market Sentiment</p>
            <div className="mt-2">
              <span
                className={
                  overview.marketSentiment === 'bullish'
                    ? ds.sentimentBullish
                    : overview.marketSentiment === 'bearish'
                      ? ds.sentimentBearish
                      : ds.sentimentNeutral
                }
              >
                {overview.marketSentiment === 'bullish' ? '▲' : overview.marketSentiment === 'bearish' ? '▼' : '●'}{' '}
                {overview.marketSentiment.charAt(0).toUpperCase() + overview.marketSentiment.slice(1)}
              </span>
            </div>
            <p className={ds.overviewSubtext}>Based on technical indicators</p>
          </div>
        </div>

        {/* ── Top Gainers & Losers ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gainers */}
          <div className={commonStyles.card}>
            <h3 className="text-lg font-semibold text-white mb-4">
              <span className="text-emerald-400 mr-2">▲</span>Top Gainers
            </h3>
            <div className="space-y-1">
              {gainers.map((m, i) => (
                <Link
                  key={m.id}
                  href={`/minerals/${m.id}`}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-gray-700/30 transition-colors"
                >
                  <span className="text-gray-500 text-xs w-4">{i + 1}</span>
                  <span className="text-white text-sm font-bold w-10">{m.symbol}</span>
                  <span className="text-gray-300 text-sm flex-1">{m.name}</span>
                  <span className="text-gray-400 text-xs">{formatPrice(m.currentPrice)}</span>
                  <span className="text-emerald-400 text-sm font-semibold min-w-15 text-right">
                    +{m.changePercent24h.toFixed(2)}%
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Losers */}
          <div className={commonStyles.card}>
            <h3 className="text-lg font-semibold text-white mb-4">
              <span className="text-red-400 mr-2">▼</span>Top Losers
            </h3>
            <div className="space-y-1">
              {losers.map((m, i) => (
                <Link
                  key={m.id}
                  href={`/minerals/${m.id}`}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-gray-700/30 transition-colors"
                >
                  <span className="text-gray-500 text-xs w-4">{i + 1}</span>
                  <span className="text-white text-sm font-bold w-10">{m.symbol}</span>
                  <span className="text-gray-300 text-sm flex-1">{m.name}</span>
                  <span className="text-gray-400 text-xs">{formatPrice(m.currentPrice)}</span>
                  <span className="text-red-400 text-sm font-semibold min-w-15 text-right">
                    {m.changePercent24h.toFixed(2)}%
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── Market Heat Map ── */}
        <div className="mb-8">
          <h2 className={commonStyles.sectionTitle}>Market Heat Map</h2>
          <div className={`${commonStyles.card} grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2`}>
            {minerals.map((m) => {
              const pct = m.changePercent24h;
              const isUp = pct >= 0;
              return (
                <Link
                  key={m.id}
                  href={`/minerals/${m.id}`}
                  className={`rounded-xl p-3 text-center border transition-transform hover:scale-105 ${
                    isUp
                      ? 'bg-emerald-500/10 border-emerald-500/20'
                      : 'bg-red-500/10 border-red-500/20'
                  }`}
                >
                  <div className="text-white text-xs font-bold">{m.symbol}</div>
                  <div className={`text-sm font-bold mt-1 ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatPercentage(pct)}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── Volume Leaders ── */}
        <div className="mb-8">
          <h2 className={commonStyles.sectionTitle}>Volume Leaders</h2>
          <div className={commonStyles.card}>
            {volumeLeaders.map((m, idx) => (
              <Link
                key={m.id}
                href={`/minerals/${m.id}`}
                className="flex items-center gap-4 py-3 border-b border-gray-700/30 last:border-0 hover:bg-gray-700/20 px-2 rounded-lg transition-colors"
              >
                <span className="text-gray-500 text-sm font-bold w-5">{idx + 1}</span>
                <span className="text-white text-sm font-semibold w-10">{m.symbol}</span>
                <span className="text-gray-400 text-sm w-24">{m.name}</span>
                <div className="flex-1 h-2 bg-gray-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-violet-500/60"
                    style={{ width: `${(m.volume24h / maxVol) * 100}%` }}
                  />
                </div>
                <span className="text-gray-300 text-sm font-medium w-20 text-right">
                  {formatVolume(m.volume24h)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Market Signals Table ── */}
        <div className="mb-8">
          <div className={ds.sectionHeader}>
            <h2 className={ds.sectionTitle}>Market Signals</h2>
            <Link href="/insights" className={ds.viewAll}>
              Full Analysis →
            </Link>
          </div>
          <div className={`${commonStyles.card} overflow-x-auto`}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700/50">
                  <th className="text-gray-400 font-medium text-left py-2 px-3">Mineral</th>
                  <th className="text-gray-400 font-medium text-left py-2 px-3">Trend</th>
                  <th className="text-gray-400 font-medium text-right py-2 px-3">RSI</th>
                  <th className="text-gray-400 font-medium text-right py-2 px-3">Signal</th>
                </tr>
              </thead>
              <tbody>
                {trends.map((t) => (
                  <tr key={t.mineralId} className="border-b border-gray-700/20 last:border-0">
                    <td className="text-white py-2.5 px-3 font-semibold">
                      {t.name} <span className="text-gray-500">{t.symbol}</span>
                    </td>
                    <td
                      className={`py-2.5 px-3 capitalize ${
                        t.trend === 'up'
                          ? 'text-emerald-400'
                          : t.trend === 'down'
                            ? 'text-red-400'
                            : 'text-yellow-400'
                      }`}
                    >
                      {t.trend}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-semibold ${
                        t.rsi > 70
                          ? 'text-red-400'
                          : t.rsi < 30
                            ? 'text-emerald-400'
                            : 'text-gray-300'
                      }`}
                    >
                      {t.rsi}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${SIGNAL_COLORS[t.signal]} ${
                          t.signal.includes('buy')
                            ? 'bg-emerald-500/10'
                            : t.signal.includes('sell')
                              ? 'bg-red-500/10'
                              : 'bg-yellow-500/10'
                        }`}
                      >
                        {SIGNAL_LABELS[t.signal]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Latest Insights ── */}
        <div className="mb-12">
          <div className={ds.sectionHeader}>
            <h2 className={ds.sectionTitle}>Latest Insights</h2>
            <Link href="/insights" className={ds.viewAll}>
              All Insights →
            </Link>
          </div>
          <div className={ds.insightsGrid}>
            {insights.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                href={`/insights/${article.id}`}
                className={ds.insightCard}
              >
                <div className={`${ds.insightImage} bg-linear-to-br from-gray-700 to-gray-800`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-12 h-12 text-white/20"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                      />
                    </svg>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium capitalize">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className={ds.insightBody}>
                  <p className={ds.insightCategory}>{article.category}</p>
                  <h3 className={ds.insightTitle}>{article.title}</h3>
                  <p className={ds.insightSummary}>{article.summary}</p>
                  <div className={ds.insightMeta}>
                    <span>{article.author}</span>
                    <span>·</span>
                    <span>{article.readTime} min read</span>
                    <span>·</span>
                    <span>{getRelativeTime(article.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
