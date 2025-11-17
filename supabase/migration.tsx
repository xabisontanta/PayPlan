import { budgetApi, expenseApi, categoryApi, goalsApi } from './client';

/**
 * Migration utility to move data from localStorage to Supabase
 * This helps users transition their data seamlessly
 */

interface MigrationResult {
  success: boolean;
  migratedItems: string[];
  errors: string[];
}

export async function migrateLocalStorageToSupabase(): Promise<MigrationResult> {
  const result: MigrationResult = {
    success: true,
    migratedItems: [],
    errors: [],
  };

  try {
    // Check for income data in localStorage
    const localIncome = localStorage.getItem('payplan_income');
    if (localIncome) {
      try {
        const incomeData = JSON.parse(localIncome);
        await budgetApi.updateIncome(incomeData);
        result.migratedItems.push('Income data');
        localStorage.removeItem('payplan_income');
      } catch (error) {
        result.errors.push('Failed to migrate income data');
      }
    }

    // Check for expenses in localStorage
    const localExpenses = localStorage.getItem('payplan_expenses');
    if (localExpenses) {
      try {
        const expenses = JSON.parse(localExpenses);
        for (const expense of expenses) {
          await expenseApi.create(expense);
        }
        result.migratedItems.push(`${expenses.length} expenses`);
        localStorage.removeItem('payplan_expenses');
      } catch (error) {
        result.errors.push('Failed to migrate expenses');
      }
    }

    // Check for budget categories in localStorage
    const localCategories = localStorage.getItem('payplan_categories');
    if (localCategories) {
      try {
        const categories = JSON.parse(localCategories);
        await categoryApi.saveAll(categories);
        result.migratedItems.push('Budget categories');
        localStorage.removeItem('payplan_categories');
      } catch (error) {
        result.errors.push('Failed to migrate categories');
      }
    }

    // Check for goals in localStorage
    const localGoals = localStorage.getItem('payplan_goals');
    if (localGoals) {
      try {
        const goals = JSON.parse(localGoals);
        for (const goal of goals) {
          await goalsApi.create(goal);
        }
        result.migratedItems.push(`${goals.length} goals`);
        localStorage.removeItem('payplan_goals');
      } catch (error) {
        result.errors.push('Failed to migrate goals');
      }
    }

    if (result.errors.length > 0) {
      result.success = false;
    }

    return result;
  } catch (error) {
    console.error('Migration error:', error);
    return {
      success: false,
      migratedItems: [],
      errors: ['Migration failed with unexpected error'],
    };
  }
}

/**
 * Export all data from Supabase to JSON
 * Useful for backup purposes
 */
export async function exportDataToJSON(): Promise<any> {
  try {
    const [income, expenses, categories, goals] = await Promise.all([
      budgetApi.getIncome(),
      expenseApi.getAll(),
      categoryApi.getAll(),
      goalsApi.getAll(),
    ]);

    return {
      version: '1.0',
      exportDate: new Date().toISOString(),
      data: {
        income,
        expenses,
        categories,
        goals,
      },
    };
  } catch (error) {
    console.error('Export error:', error);
    throw new Error('Failed to export data');
  }
}

/**
 * Import data from JSON backup
 */
export async function importDataFromJSON(jsonData: any): Promise<MigrationResult> {
  const result: MigrationResult = {
    success: true,
    migratedItems: [],
    errors: [],
  };

  try {
    if (jsonData.data.income) {
      await budgetApi.updateIncome(jsonData.data.income);
      result.migratedItems.push('Income data');
    }

    if (jsonData.data.expenses) {
      for (const expense of jsonData.data.expenses) {
        await expenseApi.create(expense);
      }
      result.migratedItems.push(`${jsonData.data.expenses.length} expenses`);
    }

    if (jsonData.data.categories) {
      await categoryApi.saveAll(jsonData.data.categories);
      result.migratedItems.push('Budget categories');
    }

    if (jsonData.data.goals) {
      for (const goal of jsonData.data.goals) {
        await goalsApi.create(goal);
      }
      result.migratedItems.push(`${jsonData.data.goals.length} goals`);
    }

    return result;
  } catch (error) {
    console.error('Import error:', error);
    return {
      success: false,
      migratedItems: result.migratedItems,
      errors: ['Import failed'],
    };
  }
}
