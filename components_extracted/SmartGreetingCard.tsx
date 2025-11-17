import React from 'react';
import { Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './ui/card';
import { motion } from 'motion/react';

interface SmartGreetingCardProps {
  userName: string;
  income: number;
  totalExpenses: number;
  previousMonthExpenses?: number;
}

export function SmartGreetingCard({
  userName,
  income,
  totalExpenses,
  previousMonthExpenses = 0,
}: SmartGreetingCardProps) {
  // Get current time for greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Calculate health score (0-100)
  const calculateHealthScore = () => {
    if (income === 0) return 0;
    
    const expenseRatio = totalExpenses / income;
    
    // Score logic:
    // 0-50% expenses = 90-100 (Excellent)
    // 50-70% expenses = 70-89 (Good)
    // 70-85% expenses = 50-69 (Moderate)
    // 85-100% expenses = 30-49 (Poor)
    // >100% expenses = 0-29 (Critical)
    
    if (expenseRatio <= 0.5) {
      return Math.round(90 + (0.5 - expenseRatio) * 20);
    } else if (expenseRatio <= 0.7) {
      return Math.round(70 + (0.7 - expenseRatio) * 95);
    } else if (expenseRatio <= 0.85) {
      return Math.round(50 + (0.85 - expenseRatio) * 133);
    } else if (expenseRatio <= 1.0) {
      return Math.round(30 + (1.0 - expenseRatio) * 133);
    } else {
      return Math.max(0, Math.round(30 - (expenseRatio - 1.0) * 100));
    }
  };

  const healthScore = calculateHealthScore();

  // Get health status and color
  const getHealthStatus = () => {
    if (healthScore >= 70) {
      return { label: 'Good', color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/30' };
    } else if (healthScore >= 50) {
      return { label: 'Moderate', color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500/30' };
    } else {
      return { label: 'Poor', color: 'text-red-500', bgColor: 'bg-red-500/10', borderColor: 'border-red-500/30' };
    }
  };

  const healthStatus = getHealthStatus();

  // Calculate comparison with last month
  const calculateComparison = () => {
    if (previousMonthExpenses === 0) return { better: true, percentage: 0 };
    const difference = previousMonthExpenses - totalExpenses;
    const percentage = Math.abs(Math.round((difference / previousMonthExpenses) * 100));
    return { better: difference > 0, percentage };
  };

  const comparison = calculateComparison();

  // Calculate potential savings by month-end
  const potentialSavings = income > 0 ? Math.max(0, income - totalExpenses) : 0;
  const additionalSavings = comparison.better && previousMonthExpenses > 0
    ? Math.round((totalExpenses - previousMonthExpenses) * -1)
    : 0;

  // Generate AI summary
  const getAISummary = () => {
    if (income === 0) {
      return "Set your income to get started with personalized insights!";
    }

    if (healthScore >= 70) {
      return `You're doing great this month! Your spending score is ${healthScore} (${healthStatus.label}) ${
        comparison.percentage > 0 ? `— ${comparison.percentage}% better than last month.` : '— keep up the good work!'
      }`;
    } else if (healthScore >= 50) {
      return `You're managing okay. Your spending score is ${healthScore} (${healthStatus.label}). ${
        comparison.better ? `You're ${comparison.percentage}% better than last month!` : 'Try to reduce non-essential expenses.'
      }`;
    } else {
      return `Your spending needs attention. Score: ${healthScore} (${healthStatus.label}). ${
        totalExpenses > income ? 'You\'re spending more than you earn.' : 'Consider cutting back on expenses.'
      }`;
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/15 to-primary/5 border-primary/30 overflow-hidden relative">
      {/* Animated background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          {/* Left side - Greeting */}
          <div className="flex-1 min-w-[300px]">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-2xl text-foreground">
                {getGreeting()}, {userName}
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-4 max-w-2xl">
              {getAISummary()}
            </p>

            {potentialSavings > 0 && (
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-foreground">
                  Keep it up and you'll save{' '}
                  <span className="text-primary">R{potentialSavings.toLocaleString()}</span>
                  {additionalSavings > 0 && (
                    <span className="text-primary">
                      {' '}(+R{additionalSavings.toLocaleString()} more)
                    </span>
                  )}{' '}
                  by month-end.
                </span>
              </div>
            )}
          </div>

          {/* Right side - Health Score */}
          <div className={`${healthStatus.bgColor} ${healthStatus.borderColor} border-2 rounded-2xl p-6 min-w-[200px]`}>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Financial Health</p>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="relative inline-flex items-center justify-center">
                  {/* Circular progress background */}
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-secondary/30"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - healthScore / 100)}`}
                      className={healthStatus.color}
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - healthScore / 100) }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className={`text-4xl ${healthStatus.color}`}>
                      {healthScore}
                    </span>
                    <span className="text-xs text-muted-foreground">/ 100</span>
                  </div>
                </div>
              </motion.div>
              <div className="mt-3">
                <span className={`inline-flex items-center gap-1 px-3 py-1 ${healthStatus.bgColor} ${healthStatus.borderColor} border rounded-full`}>
                  {healthScore >= 70 ? (
                    <TrendingUp className={`w-3 h-3 ${healthStatus.color}`} />
                  ) : (
                    <TrendingDown className={`w-3 h-3 ${healthStatus.color}`} />
                  )}
                  <span className={`text-sm ${healthStatus.color}`}>
                    {healthStatus.label}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
