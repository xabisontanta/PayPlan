import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';

export interface BudgetItem {
  id: string;
  name: string;
  amount: number;
}

interface BudgetCategoryBoxProps {
  title: string;
  icon: React.ReactNode;
  items: BudgetItem[];
  onAddItem: (name: string, amount: number) => void;
  onDeleteItem: (id: string) => void;
}

export function BudgetCategoryBox({
  title,
  icon,
  items,
  onAddItem,
  onDeleteItem,
}: BudgetCategoryBoxProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemAmount, setItemAmount] = useState('');

  const total = items.reduce((sum, item) => sum + item.amount, 0);

  const handleAddItem = () => {
    if (itemName.trim() && itemAmount) {
      const amount = parseFloat(itemAmount);
      if (!isNaN(amount) && amount > 0) {
        onAddItem(itemName.trim(), amount);
        setItemName('');
        setItemAmount('');
        setIsAdding(false);
      }
    }
  };

  return (
    <Card className="p-6 bg-card border-border hover:border-primary/30 transition-all">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-lg">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-xl text-foreground uppercase tracking-wide">{title}</h3>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <span className="text-sm text-muted-foreground">Category Total</span>
          <span className="text-2xl text-primary">R {total.toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-3 mb-6 min-h-[120px]">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg group hover:bg-secondary/50 transition-all"
          >
            <span className="text-foreground">{item.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-foreground">R {item.amount.toLocaleString()}</span>
              <button
                onClick={() => onDeleteItem(item.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-500/20 rounded"
              >
                <X className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground text-center py-8">No items added yet</p>
        )}
      </div>

      {isAdding ? (
        <div className="space-y-3">
          <Input
            placeholder="Item name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            className="h-10"
          />
          <Input
            type="number"
            placeholder="Amount (R)"
            value={itemAmount}
            onChange={(e) => setItemAmount(e.target.value)}
            className="h-10"
          />
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleAddItem}
              className="flex-1 h-9 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Add
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setIsAdding(false);
                setItemName('');
                setItemAmount('');
              }}
              className="flex-1 h-9"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsAdding(true)}
          className="w-full h-10 border-dashed border-primary/30 text-primary hover:bg-primary/10"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>
      )}
    </Card>
  );
}
