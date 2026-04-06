'use client';

import { useDashboard } from '@/context/DashboardContext';
import { formatCurrency } from '@/lib/data';
import { TrendingUp, TrendingDown, Lightbulb, Target, DollarSign, PiggyBank } from 'lucide-react';

function InsightCard({ icon: Icon, title, value, description, variant = 'default' }) {
  const variants = {
    default: 'border-border',
    highlight: 'border-primary/30 bg-primary/5',
    warning: 'border-warning/30 bg-warning/5',
  };

  return (
    <div className={`rounded-2xl border p-5 transition-all duration-300 hover:shadow-md ${variants[variant]}`}>
      <div className="flex items-start gap-4">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          variant === 'highlight' ? 'bg-primary/10' : 
          variant === 'warning' ? 'bg-warning/10' : 'bg-secondary'
        }`}>
          <Icon className={`h-5 w-5 ${
            variant === 'highlight' ? 'text-primary' : 
            variant === 'warning' ? 'text-warning' : 'text-muted-foreground'
          }`} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-1 text-lg font-semibold tracking-tight">{value}</p>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const { summary, highestCategory, monthlyComparison, transactions } = useDashboard();

  // Calculate expense ratio
  const expenseRatio = summary.income > 0 
    ? ((summary.expenses / summary.income) * 100).toFixed(0)
    : 0;

  // Calculate savings rate
  const savingsRate = summary.income > 0
    ? (((summary.income - summary.expenses) / summary.income) * 100).toFixed(0)
    : 0;

  // Get financial tip based on data
  const getFinancialTip = () => {
    if (Number(expenseRatio) > 90) {
      return "Your expenses are very high. Consider cutting non-essential spending.";
    } else if (Number(expenseRatio) > 70) {
      return "Try to reduce spending to save more for emergencies.";
    } else if (Number(expenseRatio) > 50) {
      return "You're on track! Consider investing your extra savings.";
    } else {
      return "Excellent savings rate! Your financial health looks great.";
    }
  };

  const hasTransactions = transactions.length > 0;

  if (!hasTransactions) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Financial Insights</h3>
          <p className="text-sm text-muted-foreground">Key observations about your finances</p>
        </div>
        <div className="flex h-32 items-center justify-center text-muted-foreground">
          Add transactions to see insights
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Financial Insights</h3>
        <p className="text-sm text-muted-foreground">Key observations about your finances</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Highest Spending Category */}
        {highestCategory && (
          <InsightCard
            icon={Target}
            title="Highest Spending"
            value={highestCategory[0]}
            description={`${formatCurrency(highestCategory[1])} spent total`}
            variant="warning"
          />
        )}

        {/* Monthly Comparison */}
        <InsightCard
          icon={monthlyComparison.isPositive ? TrendingUp : TrendingDown}
          title="Monthly Change"
          value={`${monthlyComparison.isPositive ? '+' : ''}${monthlyComparison.percentChange}%`}
          description={`Net ${monthlyComparison.isPositive ? 'increased' : 'decreased'} vs last month`}
          variant={monthlyComparison.isPositive ? 'highlight' : 'warning'}
        />

        {/* Savings Rate */}
        <InsightCard
          icon={PiggyBank}
          title="Savings Rate"
          value={`${savingsRate}%`}
          description={Number(savingsRate) >= 20 ? "Above recommended 20%" : "Below recommended 20%"}
          variant={Number(savingsRate) >= 20 ? 'highlight' : 'default'}
        />

        {/* Financial Tip */}
        <InsightCard
          icon={Lightbulb}
          title="Pro Tip"
          value={`${expenseRatio}% Expense Ratio`}
          description={getFinancialTip()}
          variant="default"
        />
      </div>
    </div>
  );
}
