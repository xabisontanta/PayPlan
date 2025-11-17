import React, { useState } from 'react';
import { 
  Home, 
  Car, 
  ShoppingCart, 
  PawPrint, 
  Zap, 
  Smartphone, 
  Heart, 
  ShoppingBag,
  GraduationCap,
  Coffee,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Edit2,
  Check,
  X
} from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { BudgetCategoryBox, BudgetItem } from './BudgetCategoryBox';
import { SalaryCountdown } from './SalaryCountdown';

interface BudgetCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: BudgetItem[];
}

interface BudgetPageProps {
  actualIncome: number;
  projectedIncome: number;
  categories: BudgetCategory[];
  salaryDate: Date;
  onUpdateActualIncome: (amount: number) => void;
  onUpdateProjectedIncome: (amount: number) => void;
  onAddCategoryItem: (categoryId: string, name: string, amount: number) => void;
  onDeleteCategoryItem: (categoryId: string, itemId: string) => void;
  onUpdateSalaryDate?: (date: Date) => void;
}

export function BudgetPage({
  actualIncome,
  projectedIncome,
  categories,
  salaryDate,
  onUpdateActualIncome,
  onUpdateProjectedIncome,
  onAddCategoryItem,
  onDeleteCategoryItem,
  onUpdateSalaryDate,
}: BudgetPageProps) {
  const [isEditingActual, setIsEditingActual] = useState(false);
  const [isEditingProjected, setIsEditingProjected] = useState(false);
  const [actualIncomeInput, setActualIncomeInput] = useState(actualIncome.toString());
  const [projectedIncomeInput, setProjectedIncomeInput] = useState(projectedIncome.toString());

  // Calculate totals
  const totalExpenses = categories.reduce((sum, category) => {
    return sum + category.items.reduce((catSum, item) => catSum + item.amount, 0);
  }, 0);

  // Only calculate balances if income is greater than 0
  const projectedBalance = projectedIncome > 0 ? projectedIncome - totalExpenses : 0;
  const actualBalance = actualIncome > 0 ? actualIncome - totalExpenses : 0;

  const handleSaveActualIncome = () => {
    const amount = parseFloat(actualIncomeInput);
    if (!isNaN(amount) && amount >= 0) {
      onUpdateActualIncome(amount);
      setIsEditingActual(false);
    }
  };

  const handleSaveProjectedIncome = () => {
    const amount = parseFloat(projectedIncomeInput);
    if (!isNaN(amount) && amount >= 0) {
      onUpdateProjectedIncome(amount);
      setIsEditingProjected(false);
    }
  };

  const handleCancelActualEdit = () => {
    setActualIncomeInput(actualIncome.toString());
    setIsEditingActual(false);
  };

  const handleCancelProjectedEdit = () => {
    setProjectedIncomeInput(projectedIncome.toString());
    setIsEditingProjected(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl mb-2 text-foreground">Budget Manager</h2>
        <p className="text-muted-foreground">
          Track your income, manage expenses by category, and plan ahead for financial success.
        </p>
      </div>

      {/* Income Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-muted-foreground">Actual Income</p>
                {!isEditingActual && (
                  <button
                    onClick={() => setIsEditingActual(true)}
                    className="p-1 hover:bg-primary/20 rounded transition-all"
                  >
                    <Edit2 className="w-3 h-3 text-primary" />
                  </button>
                )}
              </div>
              {isEditingActual ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={actualIncomeInput}
                    onChange={(e) => setActualIncomeInput(e.target.value)}
                    className="h-10 bg-background/50"
                    placeholder="0"
                  />
                  <Button
                    size="sm"
                    onClick={handleSaveActualIncome}
                    className="h-10 px-3 bg-primary hover:bg-primary/90"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancelActualEdit}
                    className="h-10 px-3"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <h3 className="text-3xl text-primary">R {actualIncome.toLocaleString()}</h3>
              )}
            </div>
            <div className="p-3 bg-primary/20 rounded-lg">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Current month earnings</p>
        </Card>

        <Card className="p-6 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-muted-foreground">Projected Income</p>
                {!isEditingProjected && (
                  <button
                    onClick={() => setIsEditingProjected(true)}
                    className="p-1 hover:bg-secondary/50 rounded transition-all"
                  >
                    <Edit2 className="w-3 h-3 text-muted-foreground" />
                  </button>
                )}
              </div>
              {isEditingProjected ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={projectedIncomeInput}
                    onChange={(e) => setProjectedIncomeInput(e.target.value)}
                    className="h-10 bg-background/50"
                    placeholder="0"
                  />
                  <Button
                    size="sm"
                    onClick={handleSaveProjectedIncome}
                    className="h-10 px-3 bg-primary hover:bg-primary/90"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancelProjectedEdit}
                    className="h-10 px-3"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <h3 className="text-3xl text-foreground">R {projectedIncome.toLocaleString()}</h3>
              )}
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-muted-foreground" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Expected next month</p>
        </Card>
      </div>

      {/* Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
              <h3 className="text-2xl text-foreground">R {totalExpenses.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-red-500/10 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-500" />
            </div>
          </div>
          <div className="w-full bg-secondary/30 rounded-full h-2">
            <div
              className="bg-red-500 h-2 rounded-full transition-all"
              style={{ width: `${actualIncome > 0 ? Math.min((totalExpenses / actualIncome) * 100, 100) : 0}%` }}
            />
          </div>
        </Card>

        <Card className="p-6 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Projected Balance</p>
              <h3 className={`text-2xl ${projectedBalance >= 0 ? 'text-primary' : 'text-red-500'}`}>
                R {projectedBalance.toLocaleString()}
              </h3>
            </div>
            <div className="p-2 bg-secondary/50 rounded-lg">
              <DollarSign className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Expected after expenses</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Actual Balance</p>
              <h3 className={`text-2xl ${actualBalance >= 0 ? 'text-primary' : 'text-red-500'}`}>
                R {actualBalance.toLocaleString()}
              </h3>
            </div>
            <div className="p-2 bg-primary/20 rounded-lg">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Current available funds</p>
        </Card>
      </div>

      {/* Calendar Countdown */}
      <SalaryCountdown salaryDate={salaryDate} />

      {/* Budget Categories */}
      <div>
        <h3 className="text-2xl text-foreground mb-6">Expense Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <BudgetCategoryBox
              key={category.id}
              title={category.title}
              icon={category.icon}
              items={category.items}
              onAddItem={(name, amount) => onAddCategoryItem(category.id, name, amount)}
              onDeleteItem={(itemId) => onDeleteCategoryItem(category.id, itemId)}
            />
          ))}
        </div>
      </div>

      {/* Budget Tips */}
      <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg">
        <div className="text-center max-w-3xl mx-auto">
          <h4 className="text-foreground mb-2">
            💰 Budget Planning Tips
          </h4>
          <p className="text-sm text-muted-foreground">
            Use the 50/30/20 rule: 50% for needs, 30% for wants, and 20% for savings and debt repayment. 
            Track every expense to identify areas where you can cut back and increase your savings rate.
          </p>
        </div>
      </div>
    </div>
  );
}
