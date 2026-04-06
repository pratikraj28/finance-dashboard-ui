'use client';

import { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { formatCurrency, formatDate } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Search, 
  Plus, 
  Pencil, 
  Trash2, 
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  FileText
} from 'lucide-react';
import AddTransactionModal from './AddTransactionModal';
import EditTransactionModal from './EditTransactionModal';

export default function TransactionsTable() {
  const { 
    filteredTransactions, 
    searchQuery, 
    setSearchQuery,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    isAdmin,
    deleteTransaction,
    highlightId,
  } = useDashboard();

  console.log("Current highlightId:", highlightId);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const isEmpty = filteredTransactions.length === 0;

  const handleEdit = (transaction) => {
    if (!isAdmin) return;
    setEditingTransaction(transaction);
  };

  const handleDelete = (id) => {
    if (!isAdmin) return;
    deleteTransaction(id);
  };

  return (
    <div className="rounded-2xl border border-border bg-card">
      {/* Header */}
      <div className="border-b border-border p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <p className="text-sm text-muted-foreground">
              {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          {isAdmin && (
            <Button 
              onClick={() => setShowAddModal(true)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Transaction
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <SelectValue placeholder="Filter by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4" />
                <SelectValue placeholder="Sort by" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="amount">Amount</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      {isEmpty ? (
        <EmptyState />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th className="px-4 py-3 font-medium sm:px-6">Date</th>
                <th className="px-4 py-3 font-medium sm:px-6">Description</th>
                <th className="px-4 py-3 font-medium sm:px-6">Category</th>
                <th className="px-4 py-3 font-medium sm:px-6">Type</th>
                <th className="px-4 py-3 text-right font-medium sm:px-6">Amount</th>
                {isAdmin && <th className="px-4 py-3 font-medium sm:px-6">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
               <tr 
                  key={transaction.id}
                  className={`group border-b border-border transition-all duration-500 hover:bg-secondary/50 ${
                    transaction.id === highlightId
                      ? "bg-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.8)] scale-[1.02] transition-all duration-500 ease-in-out"
                      : ""
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-4 text-sm sm:px-6">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-4 py-4 text-sm sm:px-6">
                    {transaction.description}
                  </td>
                  <td className="px-4 py-4 sm:px-6">
                    <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="px-4 py-4 sm:px-6">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      transaction.type === 'income'
                        ? 'bg-success/10 text-success'
                        : 'bg-destructive/10 text-destructive'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      )}
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </span>
                  </td>
                  <td className={`whitespace-nowrap px-4 py-4 text-right text-sm font-medium sm:px-6 ${
                    transaction.type === 'income' ? 'text-success' : 'text-destructive'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-4 sm:px-6">
                      <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <button 
                          onClick={() => handleEdit(transaction)}
                          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          aria-label="Edit transaction"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(transaction.id)}
                          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label="Delete transaction"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Transaction Modal */}
      <AddTransactionModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal} 
      />

      {/* Edit Transaction Modal */}
      <EditTransactionModal
        transaction={editingTransaction}
        open={!!editingTransaction}
        onOpenChange={(open) => !open && setEditingTransaction(null)}
      />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
        <FileText className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="mt-4 text-lg font-medium">No transactions found</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Try adjusting your search or filter criteria
      </p>
    </div>
  );
}
