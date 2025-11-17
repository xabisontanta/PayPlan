import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Card } from './ui/card';

interface BudgetOverviewProps {
  income: number;
  totalExpenses: number;
  savings: number;
}

export function BudgetOverview({ income, totalExpenses, savings }: BudgetOverviewProps) {
  const savingsPercentage = income > 0 ? ((savings / income) * 100).toFixed(1) : 0;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6 bg-card border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted-foreground mb-1">Monthly Income</p>
            <h3 className="text-3xl text-foreground">R {income.toLocaleString()}</h3>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted-foreground mb-1">Total Expenses</p>
            <h3 className="text-3xl text-foreground">R {totalExpenses.toLocaleString()}</h3>
          </div>
          <div className="p-3 bg-destructive/10 rounded-lg">
            <TrendingDown className="w-6 h-6 text-destructive" />
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted-foreground mb-1">Available to Save</p>
            <h3 className="text-3xl text-primary">R {savings.toLocaleString()}</h3>
            <p className="text-sm text-muted-foreground mt-1">{savingsPercentage}% of income</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            <Wallet className="w-6 h-6 text-primary" />
          </div>
        </div>
      </Card>
    </div>
  );
}
