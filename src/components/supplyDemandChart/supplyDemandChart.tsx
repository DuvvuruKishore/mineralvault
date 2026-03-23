'use client';

import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SupplyChartProps {
  data: { name: string; value: number }[];
  title: string;
}

const COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#6366f1', '#ef4444'];

export const SupplyDemandChart = ({ data, title }: SupplyChartProps) => {
  return (
    <div>
      <h4 className="text-sm font-medium text-gray-400 mb-3">{title}</h4>
      <ResponsiveContainer width="100%" height={220}>
        <RechartsPie>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(17, 24, 39, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            formatter={(value) => [`${value}%`, '']}
          />
          <Legend
            formatter={(value: string) => (
              <span className="text-gray-300 text-xs">{value}</span>
            )}
          />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
};
