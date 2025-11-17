import React from 'react';
import { InvestmentProjection } from './InvestmentProjection';
import { TradingViewChart } from './TradingViewChart';
import { BrokerRecommendations } from './BrokerRecommendations';
import { BusinessNews } from './BusinessNews';

interface InvestmentPageProps {
  monthlySavings: number;
}

export function InvestmentPage({ monthlySavings }: InvestmentPageProps) {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl mb-2 text-foreground">Investment Center</h2>
        <p className="text-muted-foreground">
          Plan your investments, track market trends, and discover the best brokers for your financial goals.
        </p>
      </div>

      {/* 5-Year Investment Projection */}
      <InvestmentProjection monthlySavings={monthlySavings} />

      {/* TradingView Chart */}
      <TradingViewChart />

      {/* Two Column Layout for News and Brokers */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <BusinessNews />
        <BrokerRecommendations />
      </div>

      {/* Investment Tips */}
      <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg">
        <div className="text-center max-w-3xl mx-auto">
          <h4 className="text-foreground mb-2">
            🎯 Smart Investment Strategy
          </h4>
          <p className="text-sm text-muted-foreground">
            Diversify your portfolio across different asset classes. Start with low-cost index funds or ETFs, 
            and consider consulting with a financial advisor before making major investment decisions. 
            Remember: past performance doesn't guarantee future results.
          </p>
        </div>
      </div>
    </div>
  );
}
