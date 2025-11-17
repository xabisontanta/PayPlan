import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Award,
  Crown,
  LogOut,
  Bell,
  Shield,
  Target
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface UserProfileSidebarProps {
  totalSavings?: number;
  savingsGoal?: number;
  activeGoalsCount?: number;
}

export function UserProfileSidebar({ 
  totalSavings = 0, 
  savingsGoal = 40000,
  activeGoalsCount = 0,
}: UserProfileSidebarProps) {
  const achievements = [
    { icon: <Award className="w-4 h-4" />, label: 'Budget Master', color: 'text-primary' },
    { icon: <Crown className="w-4 h-4" />, label: 'Premium Member', color: 'text-yellow-500' },
    { icon: <Shield className="w-4 h-4" />, label: 'Verified', color: 'text-blue-500' },
  ];

  return (
    <div className="w-80 h-screen bg-card border-l border-border flex flex-col sticky top-0 overflow-y-auto">
      {/* Profile Header */}
      <div className="p-6">
        <div className="flex flex-col items-center text-center">
          <Avatar className="w-24 h-24 mb-4 ring-4 ring-primary/20">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="bg-primary/20 text-primary text-2xl">TM</AvatarFallback>
          </Avatar>
          
          <h3 className="text-xl text-foreground mb-1">Thabo Mokoena</h3>
          <p className="text-sm text-muted-foreground mb-3">thabo.mokoena@email.com</p>
          
          <Badge className="bg-primary/10 text-primary border-primary/20">
            Pro Member
          </Badge>
        </div>
      </div>

      <Separator />

      {/* User Stats */}
      <div className="p-6">
        <h4 className="text-sm text-muted-foreground mb-4">Account Overview</h4>
        
        <div className="space-y-4">
          <Card className="p-4 bg-secondary/30 border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Savings</span>
              <span className="text-sm text-primary">
                {savingsGoal > 0 ? Math.round((totalSavings / savingsGoal) * 100) : 0}%
              </span>
            </div>
            <Progress value={savingsGoal > 0 ? (totalSavings / savingsGoal) * 100 : 0} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              R {totalSavings.toLocaleString()} of R {savingsGoal.toLocaleString()}
            </p>
          </Card>

          <Card className="p-4 bg-secondary/30 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Goals</p>
                <p className="text-foreground text-xl">{activeGoalsCount}</p>
              </div>
              <Target className="w-8 h-8 text-primary" />
            </div>
          </Card>

          <Card className="p-4 bg-secondary/30 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                <p className="text-foreground">January 2024</p>
              </div>
              <Calendar className="w-8 h-8 text-primary" />
            </div>
          </Card>
        </div>
      </div>

      <Separator />

      {/* Achievements */}
      <div className="p-6">
        <h4 className="text-sm text-muted-foreground mb-4">Achievements</h4>
        <div className="space-y-2">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg border border-border"
            >
              <div className={`${achievement.color}`}>
                {achievement.icon}
              </div>
              <span className="text-sm text-foreground">{achievement.label}</span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Personal Info */}
      <div className="p-6">
        <h4 className="text-sm text-muted-foreground mb-4">Contact Information</h4>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm text-foreground">thabo.mokoena@email.com</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm text-foreground">+27 82 123 4567</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm text-foreground">Johannesburg, SA</p>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Notifications */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm text-muted-foreground">Recent Notifications</h4>
          <Bell className="w-4 h-4 text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          <Card className="p-3 bg-secondary/30 border-l-4 border-l-primary">
            <p className="text-xs text-foreground mb-1">Budget Alert</p>
            <p className="text-xs text-muted-foreground">You're close to your monthly limit</p>
          </Card>
          
          <Card className="p-3 bg-secondary/30 border-l-4 border-l-blue-500">
            <p className="text-xs text-foreground mb-1">Investment Tip</p>
            <p className="text-xs text-muted-foreground">New savings opportunity available</p>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6 mt-auto">
        <Button variant="outline" className="w-full mb-2">
          <User className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
        <Button variant="ghost" className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
