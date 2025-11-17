import React from 'react';
import { ExternalLink, Star, TrendingUp, Shield, DollarSign } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Broker {
  name: string;
  description: string;
  features: string[];
  rating: number;
  minInvestment: string;
  url: string;
  recommended?: boolean;
}

export function BrokerRecommendations() {
  const brokers: Broker[] = [
    {
      name: 'EasyEquities',
      description: 'Perfect for beginners with low minimum investments and easy-to-use platform',
      features: ['R1 minimum investment', 'No monthly fees', 'Local & international stocks', 'ETFs & Crypto'],
      rating: 4.8,
      minInvestment: 'R1',
      url: 'https://www.easyequities.co.za',
      recommended: true,
    },
    {
      name: 'BrokStok',
      description: 'Professional trading platform with advanced tools and analytics',
      features: ['Advanced charting', 'Research tools', 'Tax-free savings', 'Portfolio management'],
      rating: 4.6,
      minInvestment: 'R100',
      url: 'https://www.brokstok.co.za',
    },
    {
      name: 'JSE Direct',
      description: 'Direct access to Johannesburg Stock Exchange with institutional-grade tools',
      features: ['JSE direct access', 'Real-time data', 'Professional tools', 'Dedicated support'],
      rating: 4.7,
      minInvestment: 'R1,000',
      url: 'https://www.jse.co.za',
    },
  ];

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-6 h-6 text-primary" />
        <h2 className="text-2xl">Recommended Brokers</h2>
      </div>

      <p className="text-muted-foreground mb-6">
        Start your investment journey with these trusted South African brokers
      </p>

      <div className="grid grid-cols-1 gap-4">
        {brokers.map((broker, index) => (
          <Card
            key={index}
            className={`p-6 border transition-all hover:border-primary/50 ${
              broker.recommended ? 'bg-primary/5 border-primary/30' : 'bg-secondary/30 border-border'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl text-foreground">{broker.name}</h3>
                  {broker.recommended && (
                    <Badge className="bg-primary text-primary-foreground">
                      Recommended
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-4">{broker.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {broker.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-foreground">{broker.rating}/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Min: {broker.minInvestment}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => window.open(broker.url, '_blank')}
                >
                  <span>Open Account</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <h4 className="text-foreground mb-1">Investment Protection</h4>
            <p className="text-sm text-muted-foreground">
              All recommended brokers are regulated by the Financial Sector Conduct Authority (FSCA) 
              and offer investor protection. Always do your own research before investing.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
