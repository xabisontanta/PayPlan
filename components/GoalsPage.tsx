import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  Calendar as CalendarIcon, 
  DollarSign, 
  TrendingUp,
  Trash2,
  Edit2,
  Car,
  Home,
  Plane,
  GraduationCap,
  Heart,
  PiggyBank,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { format } from 'date-fns';

export interface Goal {
  id: string;
  name: string;
  type: 'saving' | 'investment' | 'debt-reduction';
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  contributionFrequency: 'weekly' | 'monthly' | 'custom';
  priority: 'low' | 'medium' | 'high';
  description: string;
  icon: string;
  createdAt: Date;
}

interface GoalsPageProps {
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  onUpdateGoal: (id: string, goal: Partial<Goal>) => void;
  onDeleteGoal: (id: string) => void;
}

const goalIcons = [
  { icon: <Car className="w-6 h-6" />, name: 'car' },
  { icon: <Home className="w-6 h-6" />, name: 'home' },
  { icon: <Plane className="w-6 h-6" />, name: 'travel' },
  { icon: <GraduationCap className="w-6 h-6" />, name: 'education' },
  { icon: <Heart className="w-6 h-6" />, name: 'health' },
  { icon: <PiggyBank className="w-6 h-6" />, name: 'savings' },
];

export function GoalsPage({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }: GoalsPageProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'saving' as 'saving' | 'investment' | 'debt-reduction',
    targetAmount: '',
    currentAmount: '0',
    deadline: undefined as Date | undefined,
    contributionFrequency: 'monthly' as 'weekly' | 'monthly' | 'custom',
    priority: 'medium' as 'low' | 'medium' | 'high',
    description: '',
    icon: 'savings',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'saving',
      targetAmount: '',
      currentAmount: '0',
      deadline: undefined,
      contributionFrequency: 'monthly',
      priority: 'medium',
      description: '',
      icon: 'savings',
    });
  };

  const calculateAISuggestion = () => {
    if (!formData.targetAmount || !formData.deadline) return null;

    const target = parseFloat(formData.targetAmount);
    const current = parseFloat(formData.currentAmount) || 0;
    const remaining = target - current;

    if (remaining <= 0) return null;

    const today = new Date();
    const deadlineDate = new Date(formData.deadline);
    const monthsRemaining = Math.max(1, Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    const weeksRemaining = Math.max(1, Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 7)));

    const monthlyAmount = Math.ceil(remaining / monthsRemaining);
    const weeklyAmount = Math.ceil(remaining / weeksRemaining);

    return {
      monthly: monthlyAmount,
      weekly: weeklyAmount,
      monthsRemaining,
      weeksRemaining,
    };
  };

  const aiSuggestion = calculateAISuggestion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.targetAmount || !formData.deadline) return;

    onAddGoal({
      name: formData.name,
      type: formData.type,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount) || 0,
      deadline: formData.deadline,
      contributionFrequency: formData.contributionFrequency,
      priority: formData.priority,
      description: formData.description,
      icon: formData.icon,
    });

    resetForm();
    setIsCreating(false);
  };

  const getIconComponent = (iconName: string) => {
    const iconObj = goalIcons.find(i => i.name === iconName);
    return iconObj?.icon || <Target className="w-6 h-6" />;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-500 border-red-500/30';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30';
      case 'low': return 'bg-blue-500/10 text-blue-500 border-blue-500/30';
      default: return 'bg-secondary text-foreground border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl mb-2 text-foreground">Financial Goals</h2>
          <p className="text-muted-foreground">
            Set, track, and achieve your financial objectives with AI-powered insights.
          </p>
        </div>
        <Button
          onClick={() => setIsCreating(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Goal
        </Button>
      </div>

      {/* Goal Creation Form */}
      {isCreating && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-6 bg-card border-primary/30">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-primary" />
              <h3 className="text-2xl text-foreground">Create New Goal</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Goal Name */}
                <div className="space-y-2">
                  <Label htmlFor="goalName">Goal Name *</Label>
                  <Input
                    id="goalName"
                    placeholder="e.g., Buy a car, Emergency Fund"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                {/* Goal Type */}
                <div className="space-y-2">
                  <Label htmlFor="goalType">Goal Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="saving">Saving</SelectItem>
                      <SelectItem value="investment">Investment</SelectItem>
                      <SelectItem value="debt-reduction">Debt Reduction</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Target Amount */}
                <div className="space-y-2">
                  <Label htmlFor="targetAmount">Target Amount (R) *</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    placeholder="10000"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    required
                  />
                </div>

                {/* Current Amount */}
                <div className="space-y-2">
                  <Label htmlFor="currentAmount">Current Saved Amount (R)</Label>
                  <Input
                    id="currentAmount"
                    type="number"
                    placeholder="0"
                    value={formData.currentAmount}
                    onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                  />
                </div>

                {/* Deadline */}
                <div className="space-y-2">
                  <Label>Target Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.deadline ? format(formData.deadline, 'PPP') : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.deadline}
                        onSelect={(date) => setFormData({ ...formData, deadline: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Contribution Frequency */}
                <div className="space-y-2">
                  <Label>Contribution Frequency</Label>
                  <Select
                    value={formData.contributionFrequency}
                    onValueChange={(value) => setFormData({ ...formData, contributionFrequency: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority */}
                <div className="space-y-2">
                  <Label>Goal Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => setFormData({ ...formData, priority: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Icon Selection */}
                <div className="space-y-2">
                  <Label>Choose Icon</Label>
                  <div className="grid grid-cols-6 gap-2">
                    {goalIcons.map((iconItem) => (
                      <button
                        key={iconItem.name}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon: iconItem.name })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.icon === iconItem.name
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {iconItem.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description / Motivation (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Why is this goal important to you?"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              {/* AI Suggestion */}
              {aiSuggestion && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-primary/10 border border-primary/30 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm mb-2">
                        <span className="text-primary">AI Insight:</span> To reach{' '}
                        <span className="text-primary">R{parseFloat(formData.targetAmount).toLocaleString()}</span> by{' '}
                        <span className="text-primary">{formData.deadline && format(formData.deadline, 'MMMM yyyy')}</span>
                        , you need to save:
                      </p>
                      <div className="flex flex-wrap gap-4 mt-2">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-primary" />
                          <span className="text-foreground">
                            R{aiSuggestion.monthly.toLocaleString()}/month
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-primary" />
                          <span className="text-foreground">
                            R{aiSuggestion.weekly.toLocaleString()}/week
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Create Goal
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreating(false);
                    resetForm();
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      {/* Goals List */}
      {goals.length === 0 && !isCreating ? (
        <Card className="p-12 text-center bg-card border-dashed border-2">
          <Target className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl text-foreground mb-2">No Goals Yet</h3>
          <p className="text-muted-foreground mb-6">
            Start by creating your first financial goal and track your progress.
          </p>
          <Button
            onClick={() => setIsCreating(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Your First Goal
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const remaining = goal.targetAmount - goal.currentAmount;

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-lg text-primary">
                        {getIconComponent(goal.icon)}
                      </div>
                      <div>
                        <h3 className="text-xl text-foreground">{goal.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">
                          {goal.type.replace('-', ' ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getPriorityColor(goal.priority)}>
                        {goal.priority}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDeleteGoal(goal.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>

                  {goal.description && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {goal.description}
                    </p>
                  )}

                  <div className="space-y-4">
                    {/* Progress */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm text-foreground">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-3" />
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-primary">
                          R{goal.currentAmount.toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          R{goal.targetAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                        <p className="text-lg text-foreground">
                          R{remaining.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Deadline</p>
                        <p className="text-lg text-foreground">
                          {format(goal.deadline, 'MMM yyyy')}
                        </p>
                      </div>
                    </div>

                    {/* Contribution Info */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <TrendingUp className="w-4 h-4" />
                      <span>Contributing {goal.contributionFrequency}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
