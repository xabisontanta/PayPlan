import React from 'react';
import { Brain, AlertTriangle, TrendingUp, Lightbulb, PieChart } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Expense } from './ExpenseTracker';

interface AIInsightsProps {
  expenses: Expense[];
  income: number;
}

export function AIInsights({ expenses, income }: AIInsightsProps) {
  // Calculate category totals
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  // Find highest spending category
  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const savingsRate = income > 0 ? ((income - totalExpenses) / income) * 100 : 0;

  const insights = [
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      type: 'warning',
      title: 'Budget Alert',
      message: highestCategory
        ? `${highestCategory[0]} is your largest expense at R${highestCategory[1].toLocaleString()} (${((highestCategory[1] / totalExpenses) * 100).toFixed(1)}% of total spending)`
        : 'Add expenses to see insights',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      type: 'success',
      title: 'Savings Rate',
      message: savingsRate > 20
        ? `Great job! You're saving ${savingsRate.toFixed(1)}% of your income. This is above the recommended 20%.`
        : savingsRate > 0
        ? `You're saving ${savingsRate.toFixed(1)}% of your income. Try to reach 20% for better financial health.`
        : 'Your expenses equal or exceed your income. Review your spending to create a savings buffer.',
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      type: 'info',
      title: 'AI Recommendation',
      message: highestCategory && highestCategory[1] > income * 0.3
        ? `Consider reducing ${highestCategory[0]} expenses. They're consuming ${((highestCategory[1] / income) * 100).toFixed(1)}% of your income.`
        : 'Review subscription services and recurring payments for potential savings opportunities.',
    },
    {
      icon: <PieChart className="w-5 h-5" />,
      type: 'info',
      title: 'Spending Analysis',
      message: expenses.length > 0
        ? `You have ${expenses.length} tracked expenses across ${Object.keys(categoryTotals).length} categories. Average expense: R${(totalExpenses / expenses.length).toFixed(0)}`
        : 'Start adding your bills and expenses to get personalized insights.',
    },
  ];

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-6 h-6 text-primary" />
        <h2 className="text-2xl">AI Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${
                insight.type === 'warning' ? 'bg-destructive/10 text-destructive' :
                insight.type === 'success' ? 'bg-primary/10 text-primary' :
                'bg-accent/10 text-accent-foreground'
              }`}>
                {insight.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-foreground">{insight.title}</h4>
                  <Badge variant={insight.type === 'warning' ? 'destructive' : 'secondary'} className="text-xs">
                    AI
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{insight.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="text-foreground mb-1">Investment Opportunity</h4>
            <p className="text-sm text-muted-foreground">
              Based on your savings potential, you could start investing small amounts regularly. 
              Check the investment projection below to see how your money could grow over 5 years.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
