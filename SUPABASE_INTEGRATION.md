# PayPlan - Supabase Integration

## Overview
PayPlan is now **fully integrated with Supabase** for real-time data persistence. All user data including budget, expenses, goals, and income is automatically synced to Supabase's key-value store with visual feedback.

## ✨ New Features

### Real-time Sync Status
- Visual sync indicator shows when data is being saved
- Auto-hides after successful sync (3 seconds)
- States: Synced (✓), Syncing (⏳), Offline (⚠️), Error (❌)
- Toast notifications for all operations

### Smart Greeting Card
- Personalized greeting based on time of day
- AI-generated financial health summary
- Health score (0-100) with color-coded status
- Comparison with previous month's expenses
- Automatic savings calculation

### Goals Management
- Full CRUD operations synced to Supabase
- AI-powered contribution calculator
- Visual progress tracking
- Priority-based organization
- Custom icons and categories

### Live User Profile
- Real-time total savings from all goals
- Active goals counter
- Dynamic progress bars
- Synced across all sessions

## Architecture

### Frontend → Server → Database
- **Frontend**: React app making API calls via `/utils/supabase/client.tsx`
- **Server**: Hono web server at `/supabase/functions/server/index.tsx`
- **Database**: Supabase KV store accessed via `/supabase/functions/server/kv_store.tsx`

## API Endpoints

All endpoints are prefixed with `/make-server-550ca5f0`

### User Profile
- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile

### Budget & Income
- `GET /budget/income` - Get income data (actual, projected, previousMonthExpenses)
- `PUT /budget/income` - Update income data
- `GET /budget/salary-date` - Get next salary date
- `PUT /budget/salary-date` - Update salary date

### Expenses
- `GET /expenses` - Get all expenses
- `POST /expenses` - Create new expense
- `DELETE /expenses/:id` - Delete expense

### Budget Categories
- `GET /categories` - Get all budget categories
- `PUT /categories` - Save all categories (bulk update)
- `POST /categories/:categoryId/items` - Add item to category
- `DELETE /categories/:categoryId/items/:itemId` - Delete item from category

### Goals
- `GET /goals` - Get all financial goals
- `POST /goals` - Create new goal
- `PUT /goals/:id` - Update goal
- `DELETE /goals/:id` - Delete goal

## Data Structures

### Income Data
```json
{
  "actual": 25000,
  "projected": 25000,
  "previousMonthExpenses": 18500
}
```

### Expense
```json
{
  "id": "1234567890",
  "category": "Housing",
  "name": "Rent",
  "amount": 8000
}
```

### Budget Category
```json
{
  "id": "housing",
  "title": "Housing",
  "items": [
    {
      "id": "1",
      "name": "Rent",
      "amount": 8000
    }
  ]
}
```

### Goal
```json
{
  "id": "1234567890",
  "name": "Buy a car",
  "type": "saving",
  "targetAmount": 50000,
  "currentAmount": 15000,
  "deadline": "2025-12-31T00:00:00Z",
  "contributionFrequency": "monthly",
  "priority": "high",
  "description": "Save for a new car",
  "icon": "car",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

## Features

### Auto-sync
- All CRUD operations automatically sync with Supabase
- Toast notifications inform users of success/failure
- Loading state displayed while fetching initial data

### Error Handling
- All API calls wrapped in try-catch blocks
- User-friendly error messages via toast notifications
- Fallback to default values on load failure

### Data Persistence
Data is stored in Supabase KV store with the following keys:
- `user_profile` - User profile information
- `budget_income` - Income and budget data
- `salary_date` - Next salary date
- `expenses` - Array of expenses
- `budget_categories` - Array of budget categories with items
- `goals` - Array of financial goals

## 🔄 Sync Status System

The app includes a comprehensive sync status system:

### States
- **Synced**: Data successfully saved (green indicator)
- **Syncing**: Operation in progress (blue spinner)
- **Offline**: No connection to server (yellow warning)
- **Error**: Sync failed (red error)

### User Feedback
- Visual sync indicator (top-right corner)
- Toast notifications for all operations
- Last sync timestamp display
- Auto-hide after 3 seconds on success

## 📊 Real-time Features

### Dynamic User Profile
The right sidebar displays live data:
- **Total Savings**: Sum of all goal current amounts
- **Savings Goal**: Total target from all goals
- **Active Goals**: Count of all financial goals
- **Progress Bar**: Visual representation of progress

### Smart Greeting Card
Location: Dashboard top
- Time-based greeting (morning/afternoon/evening)
- Financial health score (0-100)
- AI insights based on spending patterns
- Month-over-month comparison
- Potential savings calculation

## 🛠️ Development Notes

### Running Locally
The Supabase server runs as an Edge Function. Make sure your Supabase project is properly configured.

### Adding New Features
1. Add API endpoint in `/supabase/functions/server/index.tsx`
2. Add client method in `/utils/supabase/client.tsx`
3. Update App.tsx to use the new API
4. Add sync status calls (setSyncing, setSynced, setError)
5. Add toast notifications for user feedback

### Testing
- Health check: `GET /make-server-550ca5f0/health`
- All endpoints return JSON with proper error handling
- CORS enabled for all origins during development
- Automatic health check on app load (dev mode)

## 🔧 Utilities

### Health Check
`/utils/supabase/health-check.tsx` - Automatically checks server status on load

### Migration Tool
`/utils/supabase/migration.tsx` - Utilities for:
- Migrating from localStorage to Supabase
- Exporting data to JSON (backup)
- Importing data from JSON (restore)

### Sync Status Hook
```tsx
import { useSyncStatus } from './components/SyncStatus';

const { syncState, setSyncing, setSynced, setError } = useSyncStatus();
```

## 🎨 UI Components

### SyncStatus Component
Shows real-time sync status with animations
```tsx
<SyncStatus state={syncState} lastSyncTime={lastSyncTime} />
```

### UserProfileSidebar
Displays live user data
```tsx
<UserProfileSidebar 
  totalSavings={totalGoalSavings}
  savingsGoal={totalGoalTargets}
  activeGoalsCount={activeGoalsCount}
/>
```

### SmartGreetingCard
AI-powered greeting and insights
```tsx
<SmartGreetingCard
  userName={userName}
  income={income}
  totalExpenses={totalExpenses}
  previousMonthExpenses={previousMonthExpenses}
/>
```

## 🚀 Performance

- Debounced sync operations
- Optimistic UI updates
- Error recovery with fallback to default values
- Loading states for all async operations
- Automatic retry on network errors

## 🔐 Security

- All API calls use Bearer token authentication
- CORS properly configured
- Environment variables for sensitive data
- Service role key never exposed to frontend
- Validation on both client and server

## 📱 Offline Support

When the server is unavailable:
- App loads with default demo data
- User is notified via toast
- Offline indicator shows in sync status
- Can continue using the app
- Data syncs when connection restored
