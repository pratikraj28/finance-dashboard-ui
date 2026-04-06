// Mock transaction data for the finance dashboard
export const transactions = [
  { id: 1, date: '2026-04-01', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 2, date: '2026-04-02', amount: 120, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: 3, date: '2026-04-03', amount: 85, category: 'Transport', type: 'expense', description: 'Gas refill' },
  { id: 4, date: '2026-04-05', amount: 250, category: 'Shopping', type: 'expense', description: 'New shoes' },
  { id: 5, date: '2026-03-07', amount: 500, category: 'Freelance', type: 'income', description: 'Design project' },
  { id: 6, date: '2026-03-08', amount: 45, category: 'Entertainment', type: 'expense', description: 'Movie night' },
  { id: 7, date: '2026-03-10', amount: 1200, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 8, date: '2026-03-12', amount: 200, category: 'Utilities', type: 'expense', description: 'Electric bill' },
  { id: 9, date: '2026-02-15', amount: 800, category: 'Bonus', type: 'income', description: 'Performance bonus' },
  { id: 10, date: '2026-02-18', amount: 150, category: 'Food', type: 'expense', description: 'Restaurant dinner' },
  { id: 11, date: '2026-02-20', amount: 300, category: 'Shopping', type: 'expense', description: 'Electronics' },
  { id: 12, date: '2026-01-22', amount: 60, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 13, date: '2026-01-05', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 14, date: '2025-12-05', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 15, date: '2025-12-15', amount: 450, category: 'Shopping', type: 'expense', description: 'Holiday gifts' },
  { id: 16, date: '2025-11-05', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 17, date: '2025-11-20', amount: 180, category: 'Food', type: 'expense', description: 'Thanksgiving dinner' },
];

// Calculate summary data
export function calculateSummary(txns) {
  const income = txns.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = txns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;
  
  return { income, expenses, balance };
}

// Get highest spending category
export function getHighestSpendingCategory(txns) {
  const expensesByCategory = txns
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  
  const entries = Object.entries(expensesByCategory);
  if (entries.length === 0) return null;
  
  return entries.reduce((max, curr) => curr[1] > max[1] ? curr : max);
}

// Get monthly comparison
export function getMonthlyComparison(txns) {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const currentMonthTxns = txns.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const lastMonthTxns = txns.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
  });

  const currentIncome = currentMonthTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const currentExpenses = currentMonthTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const currentNet = currentIncome - currentExpenses;

  const lastIncome = lastMonthTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const lastExpenses = lastMonthTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const lastNet = lastIncome - lastExpenses;

  const percentChange = lastNet !== 0 
    ? ((currentNet - lastNet) / Math.abs(lastNet)) * 100 
    : currentNet > 0 ? 100 : 0;

  return {
    currentMonth: { income: currentIncome, expenses: currentExpenses, net: currentNet },
    lastMonth: { income: lastIncome, expenses: lastExpenses, net: lastNet },
    percentChange: Math.round(percentChange * 10) / 10,
    isPositive: percentChange >= 0,
  };
}

// Format currency
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format date
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
