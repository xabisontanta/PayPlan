import React, { useState } from 'react';
import { DollarSign, Edit2, Check, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface IncomeInputProps {
  income: number;
  onUpdateIncome: (income: number) => void;
}

export function IncomeInput({ income, onUpdateIncome }: IncomeInputProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(income.toString());

  const handleSave = () => {
    const newIncome = parseFloat(inputValue);
    if (!isNaN(newIncome) && newIncome >= 0) {
      onUpdateIncome(newIncome);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setInputValue(income.toString());
    setIsEditing(false);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/20 rounded-lg">
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Your Monthly Income</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <span className="text-2xl text-foreground">R</span>
                <Input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-48 bg-background"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSave();
                    if (e.key === 'Escape') handleCancel();
                  }}
                />
              </div>
            ) : (
              <h3 className="text-3xl text-foreground">R {income.toLocaleString()}</h3>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleCancel}
                className="hover:bg-destructive/20 hover:text-destructive"
              >
                <X className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Check className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="hover:bg-primary/20 hover:text-primary"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
