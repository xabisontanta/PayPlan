import React from 'react';
import { Newspaper, Clock, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface NewsItem {
  title: string;
  source: string;
  time: string;
  category: string;
  trend?: 'up' | 'down';
  excerpt: string;
}

export function BusinessNews() {
  const news: NewsItem[] = [
    {
      title: 'JSE Top 40 reaches new milestone as tech stocks surge',
      source: 'Business Day',
      time: '2 hours ago',
      category: 'Markets',
      trend: 'up',
      excerpt: 'The JSE Top 40 index has broken through resistance levels as technology and financial stocks lead the rally...',
    },
    {
      title: 'Reserve Bank holds interest rates steady at 8.25%',
      source: 'Moneyweb',
      time: '5 hours ago',
      category: 'Economy',
      excerpt: 'The South African Reserve Bank has decided to maintain the repo rate, citing stabilizing inflation...',
    },
    {
      title: 'Gold prices climb as global uncertainty increases',
      source: 'Mining Weekly',
      time: '8 hours ago',
      category: 'Commodities',
      trend: 'up',
      excerpt: 'Precious metals see renewed investor interest amid global economic concerns and currency fluctuations...',
    },
    {
      title: 'EasyEquities launches new crypto trading features',
      source: 'TechCentral',
      time: '12 hours ago',
      category: 'Fintech',
      excerpt: 'Popular investment platform expands cryptocurrency offerings with additional coins and lower fees...',
    },
    {
      title: 'Retail sector shows signs of recovery in Q4',
      source: 'Business Report',
      time: '1 day ago',
      category: 'Retail',
      trend: 'up',
      excerpt: 'Consumer spending picks up as major retailers report improved sales figures heading into the new year...',
    },
    {
      title: 'Rand strengthens against major currencies',
      source: 'Reuters',
      time: '1 day ago',
      category: 'Currency',
      trend: 'up',
      excerpt: 'The South African Rand gains ground against the dollar and euro as commodity prices improve...',
    },
  ];

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-primary" />
          <h2 className="text-2xl">Latest Business News</h2>
        </div>
        <Badge variant="secondary" className="animate-pulse">
          Live
        </Badge>
      </div>

      <p className="text-muted-foreground mb-6">
        Stay updated with the latest market trends and financial news
      </p>

      <div className="space-y-4">
        {news.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/30 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                  {item.trend && (
                    <div className="flex items-center gap-1 text-primary">
                      <TrendingUp className="w-3 h-3" />
                      <span className="text-xs">Trending</span>
                    </div>
                  )}
                </div>

                <h4 className="text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>

                <p className="text-sm text-muted-foreground mb-3">
                  {item.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{item.source}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>

              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button className="text-sm text-primary hover:underline">
          View all news →
        </button>
      </div>
    </Card>
  );
}
