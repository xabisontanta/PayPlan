# PayPlan Setup Guide

## 🚀 Quick Start

PayPlan is a fully integrated budget management and investment advisory platform with AI-powered insights. Everything is pre-configured and ready to use!

## ✅ What's Already Set Up

### 1. **Supabase Backend** ✓
- Database (key-value store)
- Edge Functions (Hono server)
- Real-time sync
- CORS configuration

### 2. **Frontend Integration** ✓
- React + TypeScript
- Tailwind CSS (dark theme)
- Motion animations
- Shadcn/ui components

### 3. **Features** ✓
- Smart Greeting Card with AI insights
- Financial Health Score (0-100)
- Income & Expense tracking
- Budget categories management
- Goals with AI contribution calculator
- 5-Year Investment Projection
- TradingView charts integration
- Salary countdown timer
- Real-time sync status

## 🎯 How to Use

### Dashboard
1. **Smart Greeting** - See your personalized greeting and health score
2. **Income Input** - Set your monthly income
3. **Budget Overview** - View income, expenses, and savings
4. **Expense Tracker** - Add/delete expenses by category
5. **AI Insights** - Get smart recommendations

### Budget Page
1. **Income Management** - Edit actual and projected income
2. **Categories** - Add items to budget categories (Housing, Loans, Food, etc.)
3. **Salary Countdown** - Track days until next paycheck
4. **Balance Calculation** - Automatic balance updates

### Goals Page
1. **Create Goal** - Click "Create Goal" button
2. **Fill Details**:
   - Goal name (e.g., "Buy a car")
   - Type (Saving/Investment/Debt Reduction)
   - Target amount
   - Current saved amount
   - Deadline date
   - Contribution frequency
   - Priority level
3. **AI Insight** - See required monthly/weekly contributions
4. **Track Progress** - Visual progress bars and stats

### Investment Page
1. **5-Year Projection** - Calculate potential returns
2. **TradingView Charts** - View live market data
3. **Broker Recommendations** - Compare platforms
4. **Business News** - Stay updated

## 🔄 Data Sync

All your data is automatically saved to Supabase:
- ✅ **Green checkmark** = Saved successfully
- ⏳ **Blue spinner** = Saving in progress
- ⚠️ **Yellow warning** = Offline mode
- ❌ **Red error** = Sync failed (retry automatically)

## 📊 Understanding Your Health Score

**90-100 (Excellent)** - Spending ≤50% of income
**70-89 (Good)** - Spending 50-70% of income
**50-69 (Moderate)** - Spending 70-85% of income
**30-49 (Poor)** - Spending 85-100% of income
**0-29 (Critical)** - Spending >100% of income

## 💡 Tips for Best Results

### Getting Started
1. **Set Your Income** - Start by entering your actual monthly income
2. **Track All Expenses** - Add every expense for accurate insights
3. **Create Goals** - Set at least one financial goal to track
4. **Review Weekly** - Check your dashboard weekly for AI insights

### Budget Management
- Use **Budget Categories** to organize recurring expenses
- Set **Projected Income** if you expect income changes
- Monitor the **Balance** to see what's left after bills

### Goal Setting
- Be **realistic** with target dates
- Use **AI suggestions** for contribution amounts
- Set **priorities** to focus on important goals first
- Update **current amounts** regularly

### Investment Planning
- Use the **5-Year Projection** to see potential growth
- Start with **small amounts** if new to investing
- Review **AI insights** for savings opportunities
- Check **broker comparisons** before choosing a platform

## 🎨 Customization

### Change User Name
Edit `App.tsx` line ~22:
```tsx
const [userName] = useState('YourName');
```

### Adjust Default Income
Default demo income is R25,000. It will be replaced when you set your actual income.

### Modify Categories
Default categories:
- Housing
- Loans
- Transportation
- Food
- Personal Care
- Entertainment
- Miscellaneous

Add more in `App.tsx` starting at line ~50.

## 🔧 Troubleshooting

### Data Not Saving?
1. Check sync status indicator (top-right)
2. Open browser console (F12) for error messages
3. Check internet connection
4. Server health check runs automatically

### App Shows Default Data?
This happens on first load or when offline:
1. Set your actual income
2. Add your expenses
3. Data will sync automatically

### Health Score Shows 0?
1. Make sure income > 0
2. Add some expenses
3. Score calculates automatically

## 📱 Browser Support

Recommended browsers:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

## 🎓 Learning Resources

### Understanding Financial Health
- Track expense-to-income ratio
- Aim to save at least 20% of income
- Emergency fund = 3-6 months expenses

### Investment Basics
- Start early to benefit from compound interest
- Diversify across different assets
- Regular contributions beat timing the market

### Budget Tips
- 50/30/20 rule: 50% needs, 30% wants, 20% savings
- Review and adjust monthly
- Use categories to identify overspending

## 🚨 Important Notes

1. **Demo Data**: On first load, demo data shows how the app works
2. **Real-time Sync**: All changes save automatically to Supabase
3. **Offline Mode**: App works offline, syncs when connection returns
4. **Privacy**: Your data is stored securely in Supabase
5. **Backup**: Export data via migration utility (optional)

## 🎉 You're Ready!

Start by:
1. Setting your actual income on Dashboard
2. Adding your real expenses
3. Creating your first financial goal
4. Reviewing your AI insights

Happy budgeting! 💰✨
