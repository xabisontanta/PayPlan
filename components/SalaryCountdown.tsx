import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { motion } from 'motion/react';

interface SalaryCountdownProps {
  salaryDate: Date;
}

export function SalaryCountdown({ salaryDate }: SalaryCountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [previousWeeks, setPreviousWeeks] = useState(0);

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const difference = salaryDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(days / 7);

        // Check if a week has passed
        if (weeks !== previousWeeks) {
          setPreviousWeeks(weeks);
        }

        setTimeRemaining({
          days,
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(timer);
  }, [salaryDate, previousWeeks]);

  const weeks = Math.floor(timeRemaining.days / 7);
  const remainingDays = timeRemaining.days % 7;

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30 overflow-hidden relative">
      {/* Animated background sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-4 right-4"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles className="w-6 h-6 text-primary/40" />
        </motion.div>
        <motion.div
          className="absolute bottom-8 left-8"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <Sparkles className="w-4 h-4 text-primary/30" />
        </motion.div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-6 h-6 text-primary" />
          <h2 className="text-2xl text-foreground">Next Salary Countdown</h2>
        </div>

        {/* Weeks indicator with animation */}
        {weeks > 0 && (
          <motion.div
            key={weeks}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/40 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-lg text-primary">
                {weeks} {weeks === 1 ? 'Week' : 'Weeks'} Remaining
              </span>
            </div>
          </motion.div>
        )}

        {/* Countdown timer */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 p-8 bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-lg">
            <Clock className="w-10 h-10 text-primary" />
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-3">Time until payday</p>
              <div className="flex items-center gap-3 md:gap-6">
                {/* Days */}
                <motion.div
                  className="text-center"
                  key={`days-${timeRemaining.days}`}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-4xl md:text-5xl text-primary tabular-nums">
                    {String(timeRemaining.days).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">days</div>
                </motion.div>
                <div className="text-3xl text-primary/50">:</div>
                
                {/* Hours */}
                <motion.div
                  className="text-center"
                  key={`hours-${timeRemaining.hours}`}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-4xl md:text-5xl text-primary tabular-nums">
                    {String(timeRemaining.hours).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">hours</div>
                </motion.div>
                <div className="text-3xl text-primary/50">:</div>
                
                {/* Minutes */}
                <motion.div
                  className="text-center"
                  key={`minutes-${timeRemaining.minutes}`}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-4xl md:text-5xl text-primary tabular-nums">
                    {String(timeRemaining.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">mins</div>
                </motion.div>
                <div className="text-3xl text-primary/50">:</div>
                
                {/* Seconds */}
                <motion.div
                  className="text-center"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="text-4xl md:text-5xl text-primary tabular-nums">
                    {String(timeRemaining.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">secs</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Progress to payday</span>
            <span className="text-xs text-primary">
              {Math.round(((30 - timeRemaining.days) / 30) * 100)}%
            </span>
          </div>
          <div className="w-full bg-secondary/30 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-primary to-primary/70 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((30 - timeRemaining.days) / 30) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Salary date */}
        <div className="text-center p-4 bg-card/50 rounded-lg border border-border/50">
          <p className="text-sm text-muted-foreground">
            Salary Date: <span className="text-primary ml-1">
              {salaryDate.toLocaleDateString('en-ZA', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </span>
          </p>
        </div>
      </div>
    </Card>
  );
}
