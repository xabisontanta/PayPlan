import React, { useState } from 'react';
import { Plus, Trash2, Home, Car, ShoppingCart, Zap, Phone, Heart, MoreHorizontal } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export interface Expense {
  id: string;
  category: string;
  name: string;
  amount: number;
}

interface ExpenseTrackerProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  Housing: <Home className="w-5 h-5" />,
  Transport: <Car className="w-5 h-5" />,
  Groceries: <ShoppingCart className="w-5 h-5" />,
  Utilities: <Zap className="w-5 h-5" />,
  Communication: <Phone className="w-5 h-5" />,
  Healthcare: <Heart className="w-5 h-5" />,
  Other: <MoreHorizontal className="w-5 h-5" />,
};

const categories = Object.keys(categoryIcons);

export function ExpenseTracker({ expenses, onAddExpense, onDeleteExpense }: ExpenseTrackerProps) {
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (category && name && amount) {
      onAddExpense({
        category,
        name,
        amount: parseFloat(amount),
      });
      setCategory('');
      setName('');
      setAmount('');
    }
  };

  const groupedExpenses = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = [];
    }
    acc[expense.category].push(expense);
    return acc;
  }, {} as Record<string, Expense[]>);

  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-2xl mb-4">Expense Tracker</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 bg-secondary/50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  <div className="flex items-center gap-2">
                    {categoryIcons[cat]}
                    <span>{cat}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder="Expense name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </form>

      <div className="space-y-4">
        {Object.entries(groupedExpenses).map(([cat, items]) => (
          <div key={cat} className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              {categoryIcons[cat]}
              <span>{cat}</span>
            </div>
            <div className="space-y-2 ml-7">
              {items.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <span className="text-foreground">{expense.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-foreground">R {expense.amount.toLocaleString()}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteExpense(expense.id)}
                      className="hover:bg-destructive/20 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        {expenses.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No expenses added yet. Start tracking your bills and expenses above.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
