import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Wallet,
  X,
  Check
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { motion } from 'motion/react';

export function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Check if user has seen welcome modal
    const hasSeenWelcome = localStorage.getItem('payplan_welcome_seen');
    if (!hasSeenWelcome) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('payplan_welcome_seen', 'true');
    setIsOpen(false);
  };

  const steps = [
    {
      icon: <Sparkles className="w-12 h-12 text-primary" />,
      title: 'Welcome to PayPlan!',
      description: 'Your AI-powered budget and investment advisor',
      features: [
        'Track income and expenses effortlessly',
        'Get AI-powered financial insights',
        'Set and achieve financial goals',
        'Plan 5-year investment strategies',
      ],
    },
    {
      icon: <Wallet className="w-12 h-12 text-primary" />,
      title: 'Smart Budget Management',
      description: 'Take control of your finances',
      features: [
        'Real-time financial health score (0-100)',
        'Automatic savings calculation',
        'Categorized expense tracking',
        'Month-over-month comparison',
      ],
    },
    {
      icon: <Target className="w-12 h-12 text-primary" />,
      title: 'Goal-Based Saving',
      description: 'Achieve your financial dreams',
      features: [
        'AI calculates required contributions',
        'Visual progress tracking',
        'Priority-based organization',
        'Flexible timelines and targets',
      ],
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-primary" />,
      title: 'Investment Planning',
      description: 'Grow your wealth wisely',
      features: [
        '5-year return projections',
        'Live market data integration',
        'Broker platform comparisons',
        'AI identifies saving opportunities',
      ],
    },
  ];

  const currentStepData = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleClose();
    }
  };

  const handleSkip = () => {
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl bg-card border-primary/30">
        <DialogHeader>
          <button
            onClick={handleSkip}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </DialogHeader>

        <div className="py-6">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary/10 rounded-full">
                {currentStepData.icon}
              </div>
            </div>

            {/* Title & Description */}
            <div className="text-center mb-8">
              <h2 className="text-3xl mb-3 text-foreground">
                {currentStepData.title}
              </h2>
              <p className="text-muted-foreground text-lg">
                {currentStepData.description}
              </p>
            </div>

            {/* Features */}
            <Card className="p-6 bg-secondary/30 border-border mb-8">
              <div className="space-y-4">
                {currentStepData.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-foreground">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mb-6">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleSkip}
                variant="outline"
                className="flex-1"
              >
                Skip Tour
              </Button>
              <Button
                onClick={handleNext}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {currentStep < steps.length - 1 ? 'Next' : 'Get Started'}
              </Button>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
