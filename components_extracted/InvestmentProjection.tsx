import React, { useState } from 'react';
import { TrendingUp, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface InvestmentProjectionProps {
  monthlySavings: number;
}

export function InvestmentProjection({ monthlySavings }: InvestmentProjectionProps) {
  const [investmentPercentage, setInvestmentPercentage] = useState(50);
  const [returnRate, setReturnRate] = useState(10); // Annual return rate %

  const monthlyInvestment = (monthlySavings * investmentPercentage) / 100;

  // Calculate 5-year projection with compound interest
  const calculateProjection = () => {
    const data = [];
    let totalInvested = 0;
    let portfolioValue = 0;
    const monthlyRate = returnRate / 100 / 12;

    for (let year = 0; year <= 5; year++) {
      const months = year * 12;
      
      // Calculate future value of an annuity
      if (months === 0) {
        totalInvested = 0;
        portfolioValue = 0;
      } else {
        totalInvested = monthlyInvestment * months;
        portfolioValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      }

      data.push({
        year,
        invested: Math.round(totalInvested),
        value: Math.round(portfolioValue),
        profit: Math.round(portfolioValue - totalInvested),
      });
    }

    return data;
  };

  const projectionData = calculateProjection();
  const finalValue = projectionData[projectionData.length - 1];

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-6 h-6 text-primary" />
        <h2 className="text-2xl">5-Year Investment Projection</h2>
      </div>

      {monthlySavings > 0 ? (
        <>
          <div className="space-y-6 mb-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-muted-foreground">
                  Amount to invest monthly
                </label>
                <span className="text-primary">
                  R {monthlyInvestment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
              <Slider
                value={[investmentPercentage]}
                onValueChange={(value) => setInvestmentPercentage(value[0])}
                max={100}
                step={5}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {investmentPercentage}% of your R {monthlySavings.toLocaleString()} monthly savings
              </p>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-muted-foreground">
                  Expected annual return
                </label>
                <span className="text-primary">{returnRate}%</span>
              </div>
              <Slider
                value={[returnRate]}
                onValueChange={(value) => setReturnRate(value[0])}
                min={5}
                max={20}
                step={1}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Conservative: 7-8% | Moderate: 10-12% | Aggressive: 15%+
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Invested</p>
              <p className="text-2xl text-foreground">R {finalValue.invested.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-primary/10 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Portfolio Value</p>
              <p className="text-2xl text-primary">R {finalValue.value.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-primary/10 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Profit</p>
              <p className="text-2xl text-primary">R {finalValue.profit.toLocaleString()}</p>
            </div>
          </div>

          <div className="mb-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" />
                <XAxis 
                  dataKey="year" 
                  stroke="#9CA3AF"
                  label={{ value: 'Years', position: 'insideBottom', offset: -5, fill: '#9CA3AF' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  tickFormatter={(value) => `R${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A20',
                    border: '1px solid #2A2A35',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => `R${value.toLocaleString()}`}
                />
                <Line
                  type="monotone"
                  dataKey="invested"
                  stroke="#9CA3AF"
                  strokeWidth={2}
                  name="Total Invested"
                  dot={{ fill: '#9CA3AF' }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#1CE479"
                  strokeWidth={3}
                  name="Portfolio Value"
                  dot={{ fill: '#1CE479' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <p className="text-sm text-muted-foreground mb-3">
              If you invest R {monthlyInvestment.toLocaleString(undefined, { maximumFractionDigits: 0 })} per month with an average {returnRate}% annual return, 
              you could have <span className="text-primary">R {finalValue.value.toLocaleString()}</span> in 5 years. 
              That's <span className="text-primary">R {finalValue.profit.toLocaleString()}</span> in profit!
            </p>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <span>Start Investing with EasyEquities</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            Add your income and expenses above to see your investment potential
          </p>
        </div>
      )}
    </Card>
  );
}
