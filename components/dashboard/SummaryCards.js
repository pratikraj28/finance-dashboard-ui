'use client';

import { useDashboard } from '@/context/DashboardContext';
import { formatCurrency } from '@/lib/data';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';

function SummaryCard({ title, amount, icon: Icon, trend, trendValue, variant = 'default' }) {
  const isPositive = trend === 'up';
  
  const variants = {
    default: 'bg-card',
    primary: 'bg-card ring-1 ring-primary/20',
    success: 'bg-card',
    danger: 'bg-card',
  };

  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-border p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 ${variants[variant]}`}>
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          {trendValue && (
            <div className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              isPositive 
                ? 'bg-success/10 text-success' 
                : 'bg-destructive/10 text-destructive'
            }`}>
              {isPositive ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {trendValue}
            </div>
          )}
        </div>
        
        <p className="mt-4 text-sm font-medium text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">{formatCurrency(amount)}</p>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { summary, monthlyComparison } = useDashboard();

  // Calculate trend percentages from actual monthly comparison
  const balanceTrend = monthlyComparison.isPositive ? 'up' : 'down';
  const balanceTrendValue = `${monthlyComparison.isPositive ? '+' : ''}${monthlyComparison.percentChange}%`;

  // Income trend (current vs last month)
  const incomeDiff = monthlyComparison.currentMonth.income - monthlyComparison.lastMonth.income;
  const incomePercent = monthlyComparison.lastMonth.income > 0 
    ? ((incomeDiff / monthlyComparison.lastMonth.income) * 100).toFixed(1)
    : 0;
  const incomeTrend = Number(incomePercent) >= 0 ? 'up' : 'down';
  const incomeTrendValue = `${Number(incomePercent) >= 0 ? '+' : ''}${incomePercent}%`;

  // Expenses trend (current vs last month)
  const expensesDiff = monthlyComparison.currentMonth.expenses - monthlyComparison.lastMonth.expenses;
  const expensesPercent = monthlyComparison.lastMonth.expenses > 0 
    ? ((expensesDiff / monthlyComparison.lastMonth.expenses) * 100).toFixed(1)
    : 0;
  // For expenses, going down is good
  const expensesTrend = Number(expensesPercent) <= 0 ? 'up' : 'down';
  const expensesTrendValue = `${Number(expensesPercent) >= 0 ? '+' : ''}${expensesPercent}%`;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SummaryCard 
        title="Total Balance"
        amount={summary.balance}
        icon={Wallet}
        variant="primary"
        trend={balanceTrend}
        trendValue={balanceTrendValue}
      />
      <SummaryCard 
        title="Total Income"
        amount={summary.income}
        icon={TrendingUp}
        variant="success"
        trend={incomeTrend}
        trendValue={incomeTrendValue}
      />
      <SummaryCard 
        title="Total Expenses"
        amount={summary.expenses}
        icon={TrendingDown}
        variant="danger"
        trend={expensesTrend}
        trendValue={expensesTrendValue}
      />
    </div>
  );
}
