'use client';

import { useEffect, useState, useMemo } from 'react';
import { useMineralStore } from '@/stores/useMineralStore';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendIndicator } from '@/components/trendIndicator/trendIndicator';
import { commonStyles } from '@/styles/common';
import { MINERAL_CATEGORIES } from '@/constants/minerals';
import { formatPrice } from '@/utils/formatters';
import type { Mineral } from '@/interfaces/mineral';

const COMPARE_COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#10b981'];

export const CompareView = () => {
  const { minerals, fetchMinerals, isLoading } = useMineralStore();
  const [selectedIds, setSelectedIds] = useState<string[]>(['gold', 'silver']);
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    fetchMinerals();
  }, [fetchMinerals]);

  const selectedMinerals = useMemo(() => {
    return selectedIds.map((id) => minerals.find((m) => m.id === id)).filter(Boolean) as Mineral[];
  }, [selectedIds, minerals]);

  const filteredMinerals = useMemo(() => {
    if (!searchInput) return minerals;
    const q = searchInput.toLowerCase();
    return minerals.filter((m) => m.name.toLowerCase().includes(q) || m.symbol.toLowerCase().includes(q));
  }, [minerals, searchInput]);

  const toggleMineral = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  // Merge sparkline data for comparison chart
  const chartData = useMemo(() => {
    if (selectedMinerals.length === 0) return [];
    const maxLen = Math.max(...selectedMinerals.map((m) => m.sparklineData.length));
    return Array.from({ length: maxLen }, (_, i) => {
      const point: Record<string, number | string> = { index: i };
      selectedMinerals.forEach((m) => {
        // Normalize to percentage change from start
        const start = m.sparklineData[0] || 1;
        const val = m.sparklineData[i] ?? m.sparklineData[m.sparklineData.length - 1];
        point[m.symbol] = Math.round(((val - start) / start) * 10000) / 100;
      });
      return point;
    });
  }, [selectedMinerals]);

  return (
    <div className={commonStyles.container}>
      <div className="pt-8 pb-6">
        <h1 className="text-4xl font-bold text-white mb-3">
          <span className={commonStyles.gradientText}>Compare</span> Minerals
        </h1>
        <p className="text-gray-400">Side-by-side comparison of up to 5 minerals</p>
      </div>

      {/* Selector */}
      <div className="mb-8">
        <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedIds.map((id, idx) => {
              const m = minerals.find((m) => m.id === id);
              if (!m) return null;
              return (
                <button
                  key={id}
                  onClick={() => toggleMineral(id)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-all"
                  style={{
                    borderColor: `${COMPARE_COLORS[idx]}40`,
                    backgroundColor: `${COMPARE_COLORS[idx]}15`,
                    color: COMPARE_COLORS[idx],
                  }}
                >
                  {m.symbol} - {m.name}
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              );
            })}
            {selectedIds.length < 5 && (
              <span className="text-gray-500 text-xs self-center ml-2">
                Add up to {5 - selectedIds.length} more
              </span>
            )}
          </div>
          <input
            type="text"
            placeholder="Search minerals to add..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-900/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-500/50"
          />
          {searchInput && (
            <div className="flex flex-wrap gap-2 mt-3">
              {filteredMinerals.filter((m) => !selectedIds.includes(m.id)).slice(0, 8).map((mineral) => (
                <button
                  key={mineral.id}
                  onClick={() => toggleMineral(mineral.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 bg-gray-700/50 hover:bg-amber-500/10 hover:text-amber-400 border border-gray-700/50 hover:border-amber-500/30 transition-all"
                >
                  {mineral.symbol} - {mineral.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Comparison Chart - Normalized % Change */}
      {selectedMinerals.length > 0 && (
        <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 p-6 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Price Performance (% Change)</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="index" tick={false} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val: number) => `${val}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                }}
                formatter={(value, name) => [`${Number(value).toFixed(2)}%`, String(name)]}
              />
              <Legend />
              {selectedMinerals.map((mineral, idx) => (
                <Area
                  key={mineral.id}
                  type="monotone"
                  dataKey={mineral.symbol}
                  stroke={COMPARE_COLORS[idx]}
                  fill={`${COMPARE_COLORS[idx]}15`}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Comparison Table */}
      {selectedMinerals.length > 0 && (
        <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700/50">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Property</th>
                  {selectedMinerals.map((m, idx) => (
                    <th key={m.id} className="text-right text-xs font-medium uppercase tracking-wider px-6 py-4" style={{ color: COMPARE_COLORS[idx] }}>
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/30">
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">Price</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right text-white text-sm font-medium">
                      {formatPrice(m.currentPrice)}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">24h Change</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right">
                      <TrendIndicator value={m.changePercent24h} size="sm" />
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">Category</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className={`px-6 py-3 text-right text-sm ${MINERAL_CATEGORIES[m.category].color}`}>
                      {MINERAL_CATEGORIES[m.category].label}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">24h High</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right text-gray-300 text-sm">{formatPrice(m.high24h)}</td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">24h Low</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right text-gray-300 text-sm">{formatPrice(m.low24h)}</td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">52w High</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right text-gray-300 text-sm">{formatPrice(m.high52w)}</td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-3 text-gray-400 text-sm">52w Low</td>
                  {selectedMinerals.map((m) => (
                    <td key={m.id} className="px-6 py-3 text-right text-gray-300 text-sm">{formatPrice(m.low52w)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
