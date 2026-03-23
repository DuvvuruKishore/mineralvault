'use client';

import { useMemo, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mineralDetailStyles as styles } from '@/styles/mineralCard';
import type { PricePoint, TimeRange } from '@/interfaces/mineral';
import { TIME_RANGES } from '@/constants/minerals';
import { formatPrice } from '@/utils/formatters';
import classnames from 'classnames';

interface PriceChartProps {
  data: PricePoint[];
  isLoading: boolean;
  onTimeRangeChange: (timeRange: TimeRange) => void;
  activeTimeRange: TimeRange;
}

export const PriceChart = ({ data, isLoading, onTimeRangeChange, activeTimeRange }: PriceChartProps) => {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      date: new Date(point.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      close: point.close,
      high: point.high,
      low: point.low,
      volume: point.volume,
    }));
  }, [data]);

  const isPositiveTrend = data.length > 1 && data[data.length - 1].close >= data[0].close;
  const gradientColor = isPositiveTrend ? '52, 211, 153' : '248, 113, 113';
  const strokeColor = isPositiveTrend ? '#34d399' : '#f87171';

  return (
    <div className={styles.chartSection}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Price Chart</h3>
        <div className={styles.timeRangeBar}>
          {TIME_RANGES.map((range) => (
            <button
              key={range.value}
              onClick={() => onTimeRangeChange(range.value as TimeRange)}
              className={classnames(
                styles.timeButton,
                activeTimeRange === range.value ? styles.timeButtonActive : styles.timeButtonInactive,
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="h-72 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-400" />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={`rgba(${gradientColor}, 0.3)`} stopOpacity={0.8} />
                <stop offset="95%" stopColor={`rgba(${gradientColor}, 0)`} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#6b7280', fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val: number) => formatPrice(val)}
              domain={['auto', 'auto']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '12px 16px',
              }}
              labelStyle={{ color: '#9ca3af', fontSize: 12, marginBottom: 4 }}
              itemStyle={{ color: '#fff', fontSize: 13 }}
              formatter={(value) => [formatPrice(Number(value)), 'Price']}
            />
            <Area
              type="monotone"
              dataKey="close"
              stroke={strokeColor}
              strokeWidth={2}
              fill="url(#priceGradient)"
              dot={false}
              activeDot={{ r: 4, fill: strokeColor, stroke: '#111827', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};
