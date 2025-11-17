import React from 'react';
import { BudgetOverview } from './BudgetOverview';
import { ExpenseTracker, Expense } from './ExpenseTracker';
import { AIInsights } from './AIInsights';
import { IncomeInput } from './IncomeInput';
import { SmartGreetingCard } from './SmartGreetingCard';

interface DashboardPageProps {
  userName: string;
  income: number;
  expenses: Expense[];
  totalExpenses: number;
  savings: number;
  previousMonthExpenses?: number;
  onUpdateIncome: (income: number) => void;
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
}

export function DashboardPage({
  userName,
  income,
  expenses,
  totalExpenses,
  savings,
  previousMonthExpenses = 0,
  onUpdateIncome,
  onAddExpense,
  onDeleteExpense,
}: DashboardPageProps) {
  return (
    <div className="space-y-6">
      {/* Smart Greeting Card */}
      <SmartGreetingCard
        userName={userName}
        income={income}
        totalExpenses={totalExpenses}
        previousMonthExpenses={previousMonthExpenses}
      />

      {/* Income Input */}
      <IncomeInput income={income} onUpdateIncome={onUpdateIncome} />

      {/* Budget Overview Cards */}
      <BudgetOverview
        income={income}
        totalExpenses={totalExpenses}
        savings={savings}
      />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left Column - Expense Tracker */}
        <ExpenseTracker
          expenses={expenses}
          onAddExpense={onAddExpense}
          onDeleteExpense={onDeleteExpense}
        />

        {/* Right Column - AI Insights */}
        <AIInsights expenses={expenses} income={income} />
      </div>

      {/* Footer Info */}
      <div className="mt-12 p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg">
        <div className="text-center">
          <h4 className="text-foreground mb-2">
            💡 Pro Tip: Start Small, Think Big
          </h4>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Even small monthly investments can grow significantly over time thanks to compound interest. 
            Our AI analyzes your spending patterns to find hidden savings opportunities you might have missed.
          </p>
        </div>
      </div>
    </div>
  );
}
