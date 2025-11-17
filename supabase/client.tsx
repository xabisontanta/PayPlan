import { projectId, publicAnonKey } from './info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-550ca5f0`;

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
}

async function apiRequest(endpoint: string, options: RequestOptions = { method: 'GET' }) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: options.method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`API Error (${endpoint}):`, errorText);
      throw new Error(`API request failed: ${response.status} ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
}

// User Data
export const userApi = {
  async getProfile() {
    return apiRequest('/user/profile');
  },
  async updateProfile(data: { name?: string; email?: string }) {
    return apiRequest('/user/profile', {
      method: 'PUT',
      body: data,
    });
  },
};

// Income and Budget
export const budgetApi = {
  async getIncome() {
    return apiRequest('/budget/income');
  },
  async updateIncome(data: { actual: number; projected: number }) {
    return apiRequest('/budget/income', {
      method: 'PUT',
      body: data,
    });
  },
  async getSalaryDate() {
    return apiRequest('/budget/salary-date');
  },
  async updateSalaryDate(date: string) {
    return apiRequest('/budget/salary-date', {
      method: 'PUT',
      body: { date },
    });
  },
};

// Expenses
export const expenseApi = {
  async getAll() {
    return apiRequest('/expenses');
  },
  async create(expense: { category: string; name: string; amount: number }) {
    return apiRequest('/expenses', {
      method: 'POST',
      body: expense,
    });
  },
  async delete(id: string) {
    return apiRequest(`/expenses/${id}`, {
      method: 'DELETE',
    });
  },
};

// Budget Categories
export const categoryApi = {
  async getAll() {
    return apiRequest('/categories');
  },
  async saveAll(categories: any[]) {
    return apiRequest('/categories', {
      method: 'PUT',
      body: categories,
    });
  },
  async addItem(categoryId: string, item: { name: string; amount: number }) {
    return apiRequest(`/categories/${categoryId}/items`, {
      method: 'POST',
      body: item,
    });
  },
  async deleteItem(categoryId: string, itemId: string) {
    return apiRequest(`/categories/${categoryId}/items/${itemId}`, {
      method: 'DELETE',
    });
  },
};

// Goals
export const goalsApi = {
  async getAll() {
    return apiRequest('/goals');
  },
  async create(goal: any) {
    return apiRequest('/goals', {
      method: 'POST',
      body: goal,
    });
  },
  async update(id: string, goal: any) {
    return apiRequest(`/goals/${id}`, {
      method: 'PUT',
      body: goal,
    });
  },
  async delete(id: string) {
    return apiRequest(`/goals/${id}`, {
      method: 'DELETE',
    });
  },
};
