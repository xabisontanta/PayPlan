import React, { useEffect, useRef } from 'react';
import { Card } from './ui/card';
import { TrendingUp } from 'lucide-react';

export function TradingViewChart() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (typeof window.TradingView !== 'undefined') {
        new window.TradingView.widget({
          autosize: true,
          symbol: 'JSE:TOP40',
          interval: 'D',
          timezone: 'Africa/Johannesburg',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#0A0A0F',
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          container_id: 'tradingview_widget',
          backgroundColor: '#0A0A0F',
          gridColor: '#2A2A35',
          color: '#1CE479',
        });
      }
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-6 h-6 text-primary" />
        <h2 className="text-2xl">Live Market Chart</h2>
      </div>
      <div 
        id="tradingview_widget" 
        ref={containerRef}
        className="rounded-lg overflow-hidden"
        style={{ height: '500px' }}
      />
    </Card>
  );
}

declare global {
  interface Window {
    TradingView: any;
  }
}
