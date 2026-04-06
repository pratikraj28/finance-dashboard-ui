'use client';

import { useMemo } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { useDashboard } from '@/context/DashboardContext';

const COLORS = ['#3ecf8e', '#6366f1', '#f59e0b', '#ef4444', '#a855f7', '#06b6d4'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-lg">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p className="text-sm text-primary">
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-lg">
      <p className="text-sm font-medium text-foreground">{payload[0].name}</p>
      <p className="text-sm text-primary">
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export function BalanceChart() {
  const { balanceTrend } = useDashboard();

  if (!balanceTrend || balanceTrend.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Balance Trend</h3>
          <p className="text-sm text-muted-foreground">Your balance over the last 6 months</p>
        </div>
        <div className="flex h-[300px] items-center justify-center text-muted-foreground">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Balance Trend</h3>
        <p className="text-sm text-muted-foreground">Your balance over the last 6 months</p>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3ecf8e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#3ecf8e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="var(--border)" 
              vertical={false}
            />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#3ecf8e" 
              strokeWidth={2}
              fill="url(#balanceGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function SpendingChart() {
  const { spendingByCategory } = useDashboard();

  const total = useMemo(() => 
    spendingByCategory.reduce((sum, item) => sum + item.value, 0), 
    [spendingByCategory]
  );

  if (!spendingByCategory || spendingByCategory.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Spending by Category</h3>
          <p className="text-sm text-muted-foreground">Where your money goes</p>
        </div>
        <div className="flex h-[300px] items-center justify-center text-muted-foreground">
          No expenses recorded
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Spending by Category</h3>
        <p className="text-sm text-muted-foreground">Where your money goes</p>
      </div>
      
      <div className="relative h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingByCategory}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
            >
              {spendingByCategory.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
            <Legend 
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ marginTop: '-20px' }}>
          <div className="text-center">
            <p className="text-2xl font-semibold">${total.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Total Spent</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Charts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <BalanceChart />
      <SpendingChart />
    </div>
  );
}
