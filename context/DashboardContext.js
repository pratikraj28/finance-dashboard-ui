'use client';

import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { transactions as initialTransactions, calculateSummary, getHighestSpendingCategory, getMonthlyComparison } from '@/lib/data';

const STORAGE_KEY = 'finance_dashboard_transactions';

const DashboardContext = createContext(null);

function loadTransactions() {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load transactions from localStorage:', error);
  }
  return null;
}

function saveTransactions(transactions) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Failed to save transactions to localStorage:', error);
  }
}

export function DashboardProvider({ children }) {
  const [role, setRole] = useState('admin');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isInitialized, setIsInitialized] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [highlightId, setHighlightId] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadTransactions();
    if (stored && stored.length > 0) {
      setTransactions(stored);
    }
    setIsInitialized(true);
  }, []);

  // Save to localStorage when transactions change
  useEffect(() => {
    if (isInitialized) {
      saveTransactions(transactions);
    }
  }, [transactions, isInitialized]);

  const isAdmin = role === 'admin';

  // Filtered and sorted transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.category.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
      );
    }

    // Apply type filter
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date) - new Date(a.date);
      }
      return b.amount - a.amount;
    });

    return result;
  }, [transactions, searchQuery, filterType, sortBy]);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const highestCategory = useMemo(() => getHighestSpendingCategory(transactions), [transactions]);
  const monthlyComparison = useMemo(() => getMonthlyComparison(transactions), [transactions]);

  // Compute spending by category from actual transactions
  const spendingByCategory = useMemo(() => {
    const categoryTotals = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Compute balance trend from transactions
  const balanceTrend = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentDate = new Date();
    const last6Months = [];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      last6Months.push({
        month: months[date.getMonth()],
        year: date.getFullYear(),
        monthIndex: date.getMonth(),
      });
    }

    let runningBalance = 5000; // Starting balance
    return last6Months.map(({ month, year, monthIndex }) => {
      const monthlyTxns = transactions.filter(t => {
        const txnDate = new Date(t.date);
        return txnDate.getMonth() === monthIndex && txnDate.getFullYear() === year;
      });
      
      const income = monthlyTxns.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expenses = monthlyTxns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      
      runningBalance += income - expenses;
      return { month, balance: runningBalance };
    });
  }, [transactions]);

  const addTransaction = (transaction) => {
  const id = Date.now();

  console.log("Highlight ID:", id);

  const newTransaction = {
    ...transaction,
    id,
  };

  setTransactions((prev) => [newTransaction, ...prev]);

  setHighlightId(id);

  setTimeout(() => {
    setHighlightId(null);
  }, 3000);
};

  const updateTransaction = (id, updates) => {
  if (!isAdmin) return;

  setTransactions(prev => 
    prev.map(t => t.id === id ? { ...t, ...updates } : t)
  );

  setHighlightId(id);

  setTimeout(() => {
    setHighlightId(null);
  }, 3000);
};

const deleteTransaction = (id) => {
  if (!isAdmin) return;
  setTransactions(prev => prev.filter(t => t.id !== id));
};

    const value = {
    role,
    setRole,
    isAdmin,
    transactions,
    filteredTransactions,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    summary,
    highestCategory,
    monthlyComparison,
    spendingByCategory,
    balanceTrend,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    highlightId,        
    setHighlightId,      
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
