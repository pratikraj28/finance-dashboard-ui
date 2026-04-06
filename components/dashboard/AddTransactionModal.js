'use client';

import { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const categories = [
  'Salary',
  'Freelance',
  'Bonus',
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Rent',
  'Utilities',
  'Other',
];

export default function AddTransactionModal({ open, onOpenChange }) {
  const { addTransaction } = useDashboard();
  
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    type: 'expense',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
  e.preventDefault();

  const newErrors = {};

  if (!formData.amount) newErrors.amount = "Amount is required";
  if (!formData.category) newErrors.category = "Category is required";
  if (!formData.description) newErrors.description = "Description is required";

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  addTransaction({
    ...formData,
    amount: parseFloat(formData.amount),
  });

  setFormData({
    amount: '',
    category: '',
    type: 'expense',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  setErrors({});
  onOpenChange(false);
};

  return (
   <Dialog open={open} onOpenChange={onOpenChange}>
  <DialogContent className="sm:max-w-[425px]">
  
    <DialogHeader>
      <DialogTitle>Add Transaction</DialogTitle>

      <DialogDescription>
        Fill in the details below to add a new income or expense transaction.
      </DialogDescription>

    </DialogHeader>

    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
  <Label htmlFor="amount">Amount</Label>
  <Input
    id="amount"
    type="number"
    placeholder="0.00"
    value={formData.amount}
    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
  />

  {errors.amount && (
    <p className="text-red-500 text-sm">{errors.amount}</p>
  )}
</div>

          <div className="space-y-2">
  <Label htmlFor="type">Type</Label>
  <Select 
    value={formData.type} 
    onValueChange={(value) => setFormData({ ...formData, type: value })}
  >
    <SelectTrigger>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="income">Income</SelectItem>
      <SelectItem value="expense">Expense</SelectItem>
    </SelectContent>
  </Select>
</div>

          <div className="space-y-2">
  <Label htmlFor="category">Category</Label>
  <Select 
    value={formData.category} 
    onValueChange={(value) => setFormData({ ...formData, category: value })}
  >
    <SelectTrigger>
      <SelectValue placeholder="Select category" />
    </SelectTrigger>
    <SelectContent>
      {categories.map((cat) => (
        <SelectItem key={cat} value={cat}>
          {cat}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>

  {errors.category && (
    <p className="text-red-500 text-sm">{errors.category}</p>
  )}
</div>
<div className="space-y-2">
  <Label htmlFor="description">Description</Label>
  <Input
    id="description"
    placeholder="Enter description"
    value={formData.description}
    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
  />

  {errors.description && (
    <p className="text-red-500 text-sm">{errors.description}</p>
  )}
</div>

          <div className="space-y-2">
  <Label htmlFor="date">Date</Label>
  <Input
    id="date"
    type="date"
    value={formData.date}
    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
  />
</div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
