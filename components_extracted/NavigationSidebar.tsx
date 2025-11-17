import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  TrendingUp, 
  PieChart, 
  Target, 
  CreditCard,
  FileText,
  Settings,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  id: string;
  badge?: string;
}

interface NavigationSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export function NavigationSidebar({ activePage, onNavigate }: NavigationSidebarProps) {
  const mainNavItems: NavItem[] = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', id: 'dashboard' },
    { icon: <Wallet className="w-5 h-5" />, label: 'Budget', id: 'budget', badge: '3' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Investments', id: 'investments' },
    { icon: <PieChart className="w-5 h-5" />, label: 'Analytics', id: 'analytics' },
    { icon: <Target className="w-5 h-5" />, label: 'Goals', id: 'goals' },
    { icon: <CreditCard className="w-5 h-5" />, label: 'Transactions', id: 'transactions' },
    { icon: <FileText className="w-5 h-5" />, label: 'Reports', id: 'reports' },
  ];

  const bottomNavItems: NavItem[] = [
    { icon: <Settings className="w-5 h-5" />, label: 'Settings' },
    { icon: <HelpCircle className="w-5 h-5" />, label: 'Help & Support' },
  ];

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Wallet className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl text-foreground">PayPlan</h1>
            <p className="text-xs text-muted-foreground">Smart Budget</p>
          </div>
        </div>
      </div>

      <Separator className="mx-4" />

      {/* AI Quick Action */}
      <div className="p-4">
        <Card className="p-4 bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-foreground mb-1">AI Assistant</p>
              <p className="text-xs text-muted-foreground mb-3">
                Get personalized financial advice
              </p>
              <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Ask AI
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 py-2 overflow-y-auto">
        <div className="space-y-1">
          {mainNavItems.map((item, index) => (
            <button
              key={index}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                activePage === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      <Separator className="mx-4" />

      {/* Bottom Navigation */}
      <div className="p-4 space-y-1">
        {bottomNavItems.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all"
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
