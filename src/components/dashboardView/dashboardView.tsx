'use client';

import {
  MOCK_MINERALS,
  MOCK_MARKET_OVERVIEW,
  MOCK_MARKET_TRENDS,
  MOCK_INSIGHTS,
} from '@/lib/mockData';
import { MarketTicker } from '@/components/marketTicker/marketTicker';
import Link from 'next/link';
import {
  formatLargeNumber,
  formatPrice,
  formatPercentage,
  formatVolume,
} from '@/utils/formatters';
import { SIGNAL_LABELS } from '@/constants/minerals';

/* Data is static mock — no async, no stores, no useEffect */
const overview = MOCK_MARKET_OVERVIEW;
const minerals = MOCK_MINERALS;
const trends = MOCK_MARKET_TRENDS;
const insights = MOCK_INSIGHTS;

/* Pre-compute derived views once at module level */
const gainers = [...minerals]
  .filter((m) => m.changePercent24h > 0)
  .sort((a, b) => b.changePercent24h - a.changePercent24h)
  .slice(0, 5);

const losers = [...minerals]
  .filter((m) => m.changePercent24h < 0)
  .sort((a, b) => a.changePercent24h - b.changePercent24h)
  .slice(0, 5);

const maxVol = minerals.reduce((mx, m) => Math.max(mx, m.volume24h), 0);
const volumeLeaders = [...minerals]
  .sort((a, b) => b.volume24h - a.volume24h)
  .slice(0, 5);

const rsiSorted = [...trends]
  .sort((a, b) => Math.abs(50 - b.rsi) - Math.abs(50 - a.rsi))
  .slice(0, 5);

const strongSignals = trends.filter(
  (t) => t.signal === 'strong-buy' || t.signal === 'strong-sell',
);

/* ─── inline style tokens ──────────────────────────────────── */
const S = {
  card: {
    background: 'rgba(31,41,55,.45)',
    borderRadius: 16,
    border: '1px solid rgba(55,65,81,.5)',
    padding: 20,
  } as React.CSSProperties,
  lbl: {
    color: '#9ca3af',
    fontSize: 11,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    fontWeight: 500,
  } as React.CSSProperties,
  big: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 700,
    marginTop: 8,
  } as React.CSSProperties,
  sub: { color: '#6b7280', fontSize: 12, marginTop: 4 } as React.CSSProperties,
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 600,
    marginBottom: 16,
  } as React.CSSProperties,
  grid4: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 16,
    margin: '24px 0 32px',
  } as React.CSSProperties,
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: 24,
    marginBottom: 32,
  } as React.CSSProperties,
  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24,
    marginBottom: 32,
  } as React.CSSProperties,
  heatCell: {
    borderRadius: 12,
    padding: 12,
    textAlign: 'center' as const,
    textDecoration: 'none',
    border: '1px solid rgba(55,65,81,.3)',
  } as React.CSSProperties,
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 0',
    textDecoration: 'none',
  } as React.CSSProperties,
};

const green = '#34d399';
const red = '#f87171';
const amber = '#fbbf24';
const muted = '#9ca3af';
const dim = '#6b7280';

export const DashboardView = () => {
  return (
    <div style={{ color: '#fff' }}>
      <MarketTicker />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>
        {/* ── Hero ── */}
        <div style={{ paddingTop: 32, paddingBottom: 8 }}>
          <p
            style={{
              color: amber,
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: 8,
            }}
          >
            Dashboard
          </p>
          <h1 style={{ fontSize: 40, fontWeight: 700, color: '#fff', marginBottom: 12 }}>
            Market Overview
          </h1>
          <p style={{ color: muted, fontSize: 18 }}>
            Track mineral prices, trends, and insights in real-time
          </p>
        </div>

        {/* ── Overview Cards ── */}
        <div style={S.grid4}>
          <div style={S.card}>
            <div style={S.lbl}>Total Market Cap</div>
            <div style={S.big}>{formatLargeNumber(overview.totalMarketCap)}</div>
            <div style={S.sub}>Across all tracked minerals</div>
          </div>
          <div style={S.card}>
            <div style={S.lbl}>24h Volume</div>
            <div style={S.big}>{formatLargeNumber(overview.totalVolume24h)}</div>
            <div style={S.sub}>Global trading volume</div>
          </div>
          <div style={S.card}>
            <div style={S.lbl}>Top Gainer</div>
            <div style={{ ...S.big, color: green }}>
              {overview.topGainer.symbol}{' '}
              <span style={{ fontSize: 14 }}>
                +{overview.topGainer.changePercent.toFixed(2)}%
              </span>
            </div>
            <div style={S.sub}>{overview.topGainer.name}</div>
          </div>
          <div style={S.card}>
            <div style={S.lbl}>Market Sentiment</div>
            <div
              style={{
                ...S.big,
                textTransform: 'capitalize',
                color:
                  overview.marketSentiment === 'bullish'
                    ? green
                    : overview.marketSentiment === 'bearish'
                      ? red
                      : amber,
              }}
            >
              {overview.marketSentiment}
            </div>
            <div style={S.sub}>Based on technical indicators</div>
          </div>
        </div>

        {/* ── Gainers & Losers ── */}
        <div style={S.grid2}>
          <div style={S.card}>
            <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
              <span style={{ color: green }}>&#9650;</span> Top Gainers
            </h3>
            {gainers.map((m, i) => (
              <Link
                key={m.id}
                href={`/minerals/${m.id}`}
                style={{
                  ...S.row,
                  borderBottom:
                    i < gainers.length - 1
                      ? '1px solid rgba(55,65,81,.3)'
                      : 'none',
                }}
              >
                <span style={{ color: dim, fontSize: 12, width: 16 }}>{i + 1}</span>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 700, width: 36 }}>
                  {m.symbol}
                </span>
                <span style={{ color: '#d1d5db', fontSize: 13, flex: 1 }}>
                  {m.name}
                </span>
                <span style={{ color: muted, fontSize: 12 }}>
                  {formatPrice(m.currentPrice)}
                </span>
                <span
                  style={{
                    color: green,
                    fontSize: 13,
                    fontWeight: 600,
                    minWidth: 60,
                    textAlign: 'right',
                  }}
                >
                  +{m.changePercent24h.toFixed(2)}%
                </span>
              </Link>
            ))}
          </div>

          <div style={S.card}>
            <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
              <span style={{ color: red }}>&#9660;</span> Top Losers
            </h3>
            {losers.map((m, i) => (
              <Link
                key={m.id}
                href={`/minerals/${m.id}`}
                style={{
                  ...S.row,
                  borderBottom:
                    i < losers.length - 1
                      ? '1px solid rgba(55,65,81,.3)'
                      : 'none',
                }}
              >
                <span style={{ color: dim, fontSize: 12, width: 16 }}>{i + 1}</span>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 700, width: 36 }}>
                  {m.symbol}
                </span>
                <span style={{ color: '#d1d5db', fontSize: 13, flex: 1 }}>
                  {m.name}
                </span>
                <span style={{ color: muted, fontSize: 12 }}>
                  {formatPrice(m.currentPrice)}
                </span>
                <span
                  style={{
                    color: red,
                    fontSize: 13,
                    fontWeight: 600,
                    minWidth: 60,
                    textAlign: 'right',
                  }}
                >
                  {m.changePercent24h.toFixed(2)}%
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Market Heat Map ── */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={S.sectionTitle}>Market Heat Map</h2>
          <div
            style={{
              ...S.card,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
              gap: 8,
            }}
          >
            {minerals.map((m) => {
              const intensity = Math.min(Math.abs(m.changePercent24h) * 0.15, 0.5);
              const bg =
                m.changePercent24h >= 0
                  ? `rgba(52,211,153,${0.1 + intensity})`
                  : `rgba(248,113,113,${0.1 + intensity})`;
              return (
                <Link
                  key={m.id}
                  href={`/minerals/${m.id}`}
                  style={{ ...S.heatCell, background: bg }}
                >
                  <div style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>
                    {m.symbol}
                  </div>
                  <div
                    style={{
                      color: m.changePercent24h >= 0 ? green : red,
                      fontSize: 13,
                      fontWeight: 700,
                      marginTop: 4,
                    }}
                  >
                    {formatPercentage(m.changePercent24h)}
                  </div>
                  <div style={{ color: muted, fontSize: 10, marginTop: 2 }}>
                    {formatPrice(m.currentPrice)}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── Strong Signals / RSI / Volume ── */}
        <div style={S.grid3}>
          <div style={S.card}>
            <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              &#9889; Strong Signals
            </h3>
            {strongSignals.length > 0 ? (
              strongSignals.map((t) => (
                <Link
                  key={t.mineralId}
                  href={`/minerals/${t.mineralId}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    background: 'rgba(17,24,39,.5)',
                    borderRadius: 12,
                    marginBottom: 8,
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ color: '#fff', fontSize: 14, fontWeight: 500 }}>
                    {t.name}{' '}
                    <span style={{ color: dim, fontSize: 12 }}>{t.symbol}</span>
                  </span>
                  <span
                    style={{
                      color: t.signal.includes('buy') ? green : red,
                      fontSize: 12,
                      fontWeight: 600,
                      padding: '2px 10px',
                      borderRadius: 999,
                      background: t.signal.includes('buy')
                        ? 'rgba(52,211,153,.1)'
                        : 'rgba(248,113,113,.1)',
                    }}
                  >
                    {SIGNAL_LABELS[t.signal]}
                  </span>
                </Link>
              ))
            ) : (
              <p style={{ color: dim, fontSize: 14, textAlign: 'center', padding: 16 }}>
                No strong signals
              </p>
            )}
          </div>

          <div style={S.card}>
            <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              &#128202; RSI Monitor
            </h3>
            {rsiSorted.map((t) => (
              <div
                key={t.mineralId}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(55,65,81,.2)',
                }}
              >
                <span style={{ color: '#fff', fontSize: 14, fontWeight: 500, width: 40 }}>
                  {t.symbol}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 6,
                    background: '#374151',
                    borderRadius: 3,
                    margin: '0 12px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      borderRadius: 3,
                      width: `${t.rsi}%`,
                      background:
                        t.rsi > 70 ? red : t.rsi < 30 ? green : amber,
                    }}
                  />
                </div>
                <span
                  style={{
                    color: t.rsi > 70 ? red : t.rsi < 30 ? green : '#d1d5db',
                    fontSize: 14,
                    fontWeight: 700,
                    width: 30,
                    textAlign: 'right',
                  }}
                >
                  {t.rsi}
                </span>
              </div>
            ))}
          </div>

          <div style={S.card}>
            <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              &#128293; Volume Leaders
            </h3>
            {volumeLeaders.map((m, idx) => (
              <Link
                key={m.id}
                href={`/minerals/${m.id}`}
                style={{
                  ...S.row,
                  borderBottom: '1px solid rgba(55,65,81,.2)',
                }}
              >
                <span style={{ color: dim, fontSize: 12, fontWeight: 700, width: 16 }}>
                  {idx + 1}
                </span>
                <span style={{ color: '#fff', fontSize: 14, fontWeight: 500, width: 40 }}>
                  {m.symbol}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 6,
                    background: '#374151',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      borderRadius: 3,
                      width: `${(m.volume24h / maxVol) * 100}%`,
                      background: 'rgba(167,139,250,.6)',
                    }}
                  />
                </div>
                <span style={{ color: muted, fontSize: 12 }}>
                  {formatVolume(m.volume24h)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Market Signals Table ── */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 600 }}>
              Market Signals
            </h2>
            <Link
              href="/insights"
              style={{ color: amber, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}
            >
              Full Analysis →
            </Link>
          </div>
          <div style={{ ...S.card, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(55,65,81,.5)' }}>
                  {['Mineral', 'Trend', 'RSI', 'Signal'].map((h, i) => (
                    <th
                      key={h}
                      style={{
                        color: muted,
                        fontWeight: 500,
                        padding: '8px 12px',
                        textAlign: i >= 2 ? 'right' : 'left',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trends.map((t) => (
                  <tr
                    key={t.mineralId}
                    style={{ borderBottom: '1px solid rgba(55,65,81,.2)' }}
                  >
                    <td style={{ color: '#fff', padding: '10px 12px', fontWeight: 600 }}>
                      {t.name}{' '}
                      <span style={{ color: dim }}>{t.symbol}</span>
                    </td>
                    <td
                      style={{
                        color:
                          t.trend === 'up' ? green : t.trend === 'down' ? red : amber,
                        padding: '10px 12px',
                        textTransform: 'capitalize',
                      }}
                    >
                      {t.trend}
                    </td>
                    <td
                      style={{
                        color: t.rsi > 70 ? red : t.rsi < 30 ? green : '#d1d5db',
                        padding: '10px 12px',
                        textAlign: 'right',
                        fontWeight: 600,
                      }}
                    >
                      {t.rsi}
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                      <span
                        style={{
                          color: t.signal.includes('buy')
                            ? green
                            : t.signal.includes('sell')
                              ? red
                              : amber,
                          fontSize: 12,
                          fontWeight: 600,
                          padding: '2px 10px',
                          borderRadius: 999,
                          background: t.signal.includes('buy')
                            ? 'rgba(52,211,153,.1)'
                            : t.signal.includes('sell')
                              ? 'rgba(248,113,113,.1)'
                              : 'rgba(251,191,36,.1)',
                        }}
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
        <div style={{ marginBottom: 48 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 600 }}>
              Latest Insights
            </h2>
            <Link
              href="/insights"
              style={{ color: amber, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}
            >
              All Insights →
            </Link>
          </div>
          <div style={S.grid3}>
            {insights.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                href={`/insights/${article.id}`}
                style={{ ...S.card, textDecoration: 'none', display: 'block' }}
              >
                <div
                  style={{
                    color: amber,
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  {article.category}
                </div>
                <h3
                  style={{
                    color: '#fff',
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 8,
                    lineHeight: 1.4,
                  }}
                >
                  {article.title}
                </h3>
                <p style={{ color: muted, fontSize: 13, lineHeight: 1.5 }}>
                  {article.summary.slice(0, 120)}...
                </p>
                <div style={{ color: dim, fontSize: 11, marginTop: 12 }}>
                  {article.author} &middot; {article.readTime} min read
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
