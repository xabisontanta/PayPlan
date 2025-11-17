import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Car, 
  ShoppingCart, 
  CreditCard, 
  Sparkles, 
  Coffee,
  MoreHorizontal
} from 'lucide-react';
import { NavigationSidebar } from './components/NavigationSidebar';
import { UserProfileSidebar } from './components/UserProfileSidebar';
import { DashboardPage } from './components/DashboardPage';
import { InvestmentPage } from './components/InvestmentPage';
import { BudgetPage } from './components/BudgetPage';
import { GoalsPage, Goal } from './components/GoalsPage';
import { Expense } from './components/ExpenseTracker';
import { BudgetItem } from './components/BudgetCategoryBox';
import { budgetApi, expenseApi, categoryApi, goalsApi } from './utils/supabase/client';
import { toast, Toaster } from 'sonner@2.0.3';
import { SyncStatus, useSyncStatus } from './components/SyncStatus';
import { WelcomeModal } from './components/WelcomeModal';
import './utils/supabase/health-check';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [userName] = useState('Thabo'); // User first name for greeting
  const [income, setIncome] = useState(0);
  const [projectedIncome, setProjectedIncome] = useState(0);
  const [previousMonthExpenses, setPreviousMonthExpenses] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Sync status management
  const { syncState, lastSyncTime, setSyncing, setSynced, setError } = useSyncStatus();

  // Calculate next salary date (25th of next month)
  const getNextSalaryDate = () => {
    const today = new Date();
    const salaryDay = 25;
    let nextSalary = new Date(today.getFullYear(), today.getMonth(), salaryDay);
    
    if (today.getDate() >= salaryDay) {
      nextSalary = new Date(today.getFullYear(), today.getMonth() + 1, salaryDay);
    }
    
    return nextSalary;
  };

  const [salaryDate, setSalaryDate] = useState(getNextSalaryDate());

  // Initialize default budget categories structure
  const getDefaultCategories = () => [
    {
      id: 'housing',
      title: 'Housing',
      icon: <Home className="w-6 h-6 text-primary" />,
      items: [
        { id: '1', name: 'Rent', amount: 8000 },
        { id: '2', name: 'Home Insurance', amount: 500 },
      ] as BudgetItem[],
    },
    {
      id: 'loans',
      title: 'Loans',
      icon: <CreditCard className="w-6 h-6 text-primary" />,
      items: [
        { id: '3', name: 'Car Payment', amount: 3500 },
      ] as BudgetItem[],
    },
    {
      id: 'transportation',
      title: 'Transportation',
      icon: <Car className="w-6 h-6 text-primary" />,
      items: [
        { id: '4', name: 'Fuel', amount: 1500 },
      ] as BudgetItem[],
    },
    {
      id: 'food',
      title: 'Food',
      icon: <ShoppingCart className="w-6 h-6 text-primary" />,
      items: [
        { id: '5', name: 'Groceries', amount: 4000 },
        { id: '6', name: 'Restaurants', amount: 800 },
      ] as BudgetItem[],
    },
    {
      id: 'personal-care',
      title: 'Personal Care',
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      items: [] as BudgetItem[],
    },
    {
      id: 'entertainment',
      title: 'Entertainment',
      icon: <Coffee className="w-6 h-6 text-primary" />,
      items: [] as BudgetItem[],
    },
    {
      id: 'miscellaneous',
      title: 'Miscellaneous',
      icon: <MoreHorizontal className="w-6 h-6 text-primary" />,
      items: [] as BudgetItem[],
    },
  ];

  const [budgetCategories, setBudgetCategories] = useState(getDefaultCategories());

  // Load all data from Supabase on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);

        // Load income data
        const incomeData = await budgetApi.getIncome();
        if (incomeData) {
          setIncome(incomeData.actual || 0);
          setProjectedIncome(incomeData.projected || 0);
          setPreviousMonthExpenses(incomeData.previousMonthExpenses || 0);
        }

        // Load expenses
        const expensesData = await expenseApi.getAll();
        if (expensesData && expensesData.length > 0) {
          setExpenses(expensesData);
        }

        // Load budget categories
        const categoriesData = await categoryApi.getAll();
        if (categoriesData && categoriesData.length > 0) {
          // Merge with icons from default categories
          const defaultCats = getDefaultCategories();
          const mergedCategories = categoriesData.map((cat: any) => {
            const defaultCat = defaultCats.find(dc => dc.id === cat.id);
            return {
              ...cat,
              icon: defaultCat?.icon || <MoreHorizontal className="w-6 h-6 text-primary" />,
            };
          });
          setBudgetCategories(mergedCategories);
        } else {
          // Initialize with default categories in Supabase
          const defaultCats = getDefaultCategories();
          const categoriesWithoutIcons = defaultCats.map(({ icon, ...rest }) => rest);
          await categoryApi.saveAll(categoriesWithoutIcons);
          setBudgetCategories(defaultCats);
        }

        // Load goals
        const goalsData = await goalsApi.getAll();
        if (goalsData && goalsData.length > 0) {
          // Convert date strings back to Date objects
          const goalsWithDates = goalsData.map((goal: any) => ({
            ...goal,
            deadline: new Date(goal.deadline),
            createdAt: new Date(goal.createdAt),
          }));
          setGoals(goalsWithDates);
        }

        // Load salary date
        const salaryData = await budgetApi.getSalaryDate();
        if (salaryData && salaryData.date) {
          setSalaryDate(new Date(salaryData.date));
        }

      } catch (error) {
        console.error('Error loading data from Supabase:', error);
        toast.error('Failed to connect to server. Using local storage.');
        // Set some default values so the app still works
        setIncome(25000);
        setProjectedIncome(25000);
        setPreviousMonthExpenses(18500);
        setExpenses([
          { id: '1', category: 'Housing', name: 'Rent', amount: 8000 },
          { id: '2', category: 'Transport', name: 'Car Payment', amount: 3500 },
          { id: '3', category: 'Utilities', name: 'Electricity', amount: 1200 },
          { id: '4', category: 'Groceries', name: 'Monthly Groceries', amount: 4000 },
        ]);
        setBudgetCategories(getDefaultCategories());
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleAddExpense = async (expense: Omit<Expense, 'id'>) => {
    try {
      setSyncing();
      const result = await expenseApi.create(expense);
      if (result.success) {
        setExpenses([...expenses, result.data]);
        toast.success('Expense added successfully');
        setSynced();
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      toast.error('Failed to add expense');
      setError();
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      setSyncing();
      await expenseApi.delete(id);
      setExpenses(expenses.filter((exp) => exp.id !== id));
      toast.success('Expense deleted');
      setSynced();
    } catch (error) {
      console.error('Error deleting expense:', error);
      toast.error('Failed to delete expense');
      setError();
    }
  };

  const handleUpdateActualIncome = async (amount: number) => {
    try {
      setSyncing();
      setIncome(amount);
      await budgetApi.updateIncome({
        actual: amount,
        projected: projectedIncome,
        previousMonthExpenses,
      });
      toast.success('Income updated');
      setSynced();
    } catch (error) {
      console.error('Error updating income:', error);
      toast.error('Failed to update income');
      setError();
    }
  };

  const handleUpdateProjectedIncome = async (amount: number) => {
    try {
      setSyncing();
      setProjectedIncome(amount);
      await budgetApi.updateIncome({
        actual: income,
        projected: amount,
        previousMonthExpenses,
      });
      toast.success('Projected income updated');
      setSynced();
    } catch (error) {
      console.error('Error updating projected income:', error);
      toast.error('Failed to update projected income');
      setError();
    }
  };

  const handleAddCategoryItem = async (categoryId: string, name: string, amount: number) => {
    try {
      setSyncing();
      await categoryApi.addItem(categoryId, { name, amount });
      setBudgetCategories((categories) =>
        categories.map((category) => {
          if (category.id === categoryId) {
            const newItem: BudgetItem = {
              id: Date.now().toString(),
              name,
              amount,
            };
            return {
              ...category,
              items: [...category.items, newItem],
            };
          }
          return category;
        })
      );
      toast.success('Budget item added');
      setSynced();
    } catch (error) {
      console.error('Error adding budget item:', error);
      toast.error('Failed to add budget item');
      setError();
    }
  };

  const handleDeleteCategoryItem = async (categoryId: string, itemId: string) => {
    try {
      setSyncing();
      await categoryApi.deleteItem(categoryId, itemId);
      setBudgetCategories((categories) =>
        categories.map((category) => {
          if (category.id === categoryId) {
            return {
              ...category,
              items: category.items.filter((item) => item.id !== itemId),
            };
          }
          return category;
        })
      );
      toast.success('Budget item deleted');
      setSynced();
    } catch (error) {
      console.error('Error deleting budget item:', error);
      toast.error('Failed to delete budget item');
      setError();
    }
  };

  const handleAddGoal = async (goal: Omit<Goal, 'id' | 'createdAt'>) => {
    try {
      setSyncing();
      const result = await goalsApi.create(goal);
      if (result.success) {
        const newGoal: Goal = {
          ...result.data,
          deadline: new Date(result.data.deadline),
          createdAt: new Date(result.data.createdAt),
        };
        setGoals([...goals, newGoal]);
        toast.success('Goal created successfully');
        setSynced();
      }
    } catch (error) {
      console.error('Error creating goal:', error);
      toast.error('Failed to create goal');
      setError();
    }
  };

  const handleUpdateGoal = async (id: string, updatedGoal: Partial<Goal>) => {
    try {
      setSyncing();
      await goalsApi.update(id, updatedGoal);
      setGoals(goals.map(goal => goal.id === id ? { ...goal, ...updatedGoal } : goal));
      toast.success('Goal updated');
      setSynced();
    } catch (error) {
      console.error('Error updating goal:', error);
      toast.error('Failed to update goal');
      setError();
    }
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      setSyncing();
      await goalsApi.delete(id);
      setGoals(goals.filter(goal => goal.id !== id));
      toast.success('Goal deleted');
      setSynced();
    } catch (error) {
      console.error('Error deleting goal:', error);
      toast.error('Failed to delete goal');
      setError();
    }
  };

  const handleUpdateSalaryDate = async (date: Date) => {
    try {
      setSyncing();
      setSalaryDate(date);
      await budgetApi.updateSalaryDate(date.toISOString());
      toast.success('Salary date updated');
      setSynced();
    } catch (error) {
      console.error('Error updating salary date:', error);
      toast.error('Failed to update salary date');
      setError();
    }
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const savings = income - totalExpenses;
  
  // Calculate total savings from goals
  const totalGoalSavings = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalGoalTargets = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const activeGoalsCount = goals.length;

  const renderPage = () => {
    switch (activePage) {
      case 'investments':
        return <InvestmentPage monthlySavings={savings > 0 ? savings : 0} />;
      case 'budget':
        return (
          <BudgetPage
            actualIncome={income}
            projectedIncome={projectedIncome}
            categories={budgetCategories}
            salaryDate={salaryDate}
            onUpdateActualIncome={handleUpdateActualIncome}
            onUpdateProjectedIncome={handleUpdateProjectedIncome}
            onAddCategoryItem={handleAddCategoryItem}
            onDeleteCategoryItem={handleDeleteCategoryItem}
            onUpdateSalaryDate={handleUpdateSalaryDate}
          />
        );
      case 'goals':
        return (
          <GoalsPage
            goals={goals}
            onAddGoal={handleAddGoal}
            onUpdateGoal={handleUpdateGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        );
      case 'dashboard':
      default:
        return (
          <DashboardPage
            userName={userName}
            income={income}
            expenses={expenses}
            totalExpenses={totalExpenses}
            savings={savings}
            previousMonthExpenses={previousMonthExpenses}
            onUpdateIncome={handleUpdateActualIncome}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        );
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-background dark items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen bg-background dark">
        {/* Left Sidebar - Navigation */}
        <NavigationSidebar activePage={activePage} onNavigate={setActivePage} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-6 py-8 max-w-6xl">
            {renderPage()}
          </div>
        </main>

        {/* Right Sidebar - User Profile */}
        <UserProfileSidebar 
          totalSavings={totalGoalSavings}
          savingsGoal={totalGoalTargets > 0 ? totalGoalTargets : 40000}
          activeGoalsCount={activeGoalsCount}
        />
      </div>
      
      {/* Welcome Modal for First-time Users */}
      <WelcomeModal />
      
      {/* Sync Status Indicator */}
      <SyncStatus state={syncState} lastSyncTime={lastSyncTime} />
      
      {/* Toast notifications */}
      <Toaster theme="dark" position="top-right" />
    </>
  );
}
