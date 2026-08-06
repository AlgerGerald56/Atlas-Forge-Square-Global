import React, { useEffect, useRef, useState } from 'react';
import { MarketAsset } from '../types';
import { LineChart, BarChart2, TrendingUp, TrendingDown, RefreshCw, Zap, Maximize2, ShieldAlert } from 'lucide-react';

interface LiveTradingViewChartProps {
  assets: MarketAsset[];
  selectedSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  onQuickTrade?: (symbol: string, action: 'buy' | 'sell') => void;
}

export const LiveTradingViewChart: React.FC<LiveTradingViewChartProps> = ({
  assets,
  selectedSymbol,
  onSelectSymbol,
  onQuickTrade
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartType, setChartType] = useState<'tradingview' | 'interactive'>('tradingview');
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1D');
  const [useFallback, setUseFallback] = useState(false);

  const activeAsset = assets.find((a) => a.symbol === selectedSymbol) || assets[0];

  // Dynamically load TradingView Widget
  useEffect(() => {
    if (chartType !== 'tradingview' || !containerRef.current) return;

    containerRef.current.innerHTML = '';

    const widgetContainer = document.createElement('div');
    widgetContainer.id = 'tradingview_widget_container';
    widgetContainer.style.height = '100%';
    widgetContainer.style.width = '100%';
    containerRef.current.appendChild(widgetContainer);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: activeAsset.tradingViewSymbol,
          interval: timeframe === '1D' ? '60' : timeframe === '1W' ? 'D' : 'W',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          locale: 'en',
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: 'tradingview_widget_container',
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          backgroundColor: '#0A0F1D',
          gridColor: '#1E293B'
        });
      }
    };
    script.onerror = () => {
      setUseFallback(true);
    };

    document.head.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [activeAsset.tradingViewSymbol, timeframe, chartType]);

  const isPositive = activeAsset.change24h >= 0;

  return (
    <div id="markets-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-amber-500/20 text-amber-400">
              <Zap className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Real-Time Market Terminal
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-cinzel font-bold text-silver-gold mt-1">
            Global Cryptocurrency & Equities Exchange
          </h2>
        </div>

        {/* Category Asset Switchers */}
        <div className="flex flex-wrap items-center gap-2">
          {assets.map((asset) => {
            const isSelected = asset.symbol === selectedSymbol;
            return (
              <button
                key={asset.symbol}
                onClick={() => onSelectSymbol(asset.symbol)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-extrabold'
                    : 'bg-slate-900/90 text-slate-300 hover:text-amber-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{asset.symbol}</span>
                <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-950 font-bold' : asset.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Terminal Container */}
      <div className="bg-navy-card rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Terminal Header Info & Controls Bar */}
        <div className="bg-[#070B14] p-4 sm:p-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-800 border border-amber-500/30 flex items-center justify-center font-bold font-mono text-amber-300 text-lg">
              {activeAsset.symbol.split('/')[0].slice(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-100">{activeAsset.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono font-medium uppercase border border-slate-700">
                  {activeAsset.category}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-1 font-mono text-sm">
                <span className="text-xl font-extrabold text-slate-100">
                  ${activeAsset.price < 10 ? activeAsset.price.toFixed(2) : activeAsset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <span className={`flex items-center font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {isPositive ? '+' : ''}{activeAsset.change24h}% (24h)
                </span>
              </div>
            </div>
          </div>

          {/* Controls: Timeframe & Chart Style */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-slate-800">
              {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1 text-xs font-mono font-semibold rounded cursor-pointer transition-colors ${
                    timeframe === tf ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            {/* Quick Trade Triggers */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onQuickTrade?.(activeAsset.symbol, 'buy')}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-md"
              >
                Buy {activeAsset.symbol.split('/')[0]}
              </button>
              <button
                onClick={() => onQuickTrade?.(activeAsset.symbol, 'sell')}
                className="bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-md"
              >
                Sell {activeAsset.symbol.split('/')[0]}
              </button>
            </div>
          </div>

        </div>

        {/* Main Chart Rendering Area */}
        <div className="h-[520px] relative bg-[#0A0F1D]">
          {chartType === 'tradingview' && !useFallback ? (
            <div ref={containerRef} className="w-full h-full" />
          ) : (
            /* Custom Interactive Canvas / Line Simulation Chart Fallback */
            <div className="w-full h-full p-6 flex flex-col justify-between">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>Chart Mode: Interactive Canvas Simulation</span>
                <span>24h High: ${activeAsset.high24h.toLocaleString()} | Low: ${activeAsset.low24h.toLocaleString()}</span>
              </div>

              {/* Sparkline Graphic SVG */}
              <div className="flex-1 my-4 relative flex items-center">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 700 300" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isPositive ? '#10B981' : '#EF4444'} stopOpacity="0.3" />
                      <stop offset="100%" stopColor={isPositive ? '#10B981' : '#EF4444'} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  {[50, 110, 170, 230].map((y, i) => (
                    <line key={i} x1="0" y1={y} x2="700" y2={y} stroke="#1E293B" strokeWidth="1" strokeDasharray="4 4" />
                  ))}
                  {/* Path */}
                  <path
                    d={`M 0 ${300 - (activeAsset.sparkline[0] / Math.max(...activeAsset.sparkline)) * 250} ` +
                      activeAsset.sparkline.map((val, idx) => {
                        const x = (idx / (activeAsset.sparkline.length - 1)) * 700;
                        const min = Math.min(...activeAsset.sparkline);
                        const max = Math.max(...activeAsset.sparkline);
                        const range = max - min || 1;
                        const y = 280 - ((val - min) / range) * 220;
                        return `L ${x} ${y}`;
                      }).join(' ') + ` L 700 300 L 0 300 Z`}
                    fill="url(#chartGradient)"
                  />
                  <path
                    d={`M 0 ${300 - (activeAsset.sparkline[0] / Math.max(...activeAsset.sparkline)) * 250} ` +
                      activeAsset.sparkline.map((val, idx) => {
                        const x = (idx / (activeAsset.sparkline.length - 1)) * 700;
                        const min = Math.min(...activeAsset.sparkline);
                        const max = Math.max(...activeAsset.sparkline);
                        const range = max - min || 1;
                        const y = 280 - ((val - min) / range) * 220;
                        return `L ${x} ${y}`;
                      }).join(' ')}
                    fill="none"
                    stroke={isPositive ? '#10B981' : '#EF4444'}
                    strokeWidth="3"
                  />
                </svg>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-slate-400 pt-2 border-t border-slate-800">
                <span>Volume 24h: {activeAsset.volume24h}</span>
                <span>Latency: &lt;12ms Execution</span>
              </div>
            </div>
          )}
        </div>

        {/* Asset Description Footer */}
        <div className="bg-[#070B14] p-4 border-t border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="line-clamp-1">{activeAsset.description}</p>
          <div className="flex items-center gap-2 shrink-0">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-300 font-medium">Verified Liquidity Depth: $120M+</span>
          </div>
        </div>

      </div>
    </div>
  );
};

// Add global TypeScript interface for TradingView widget
declare global {
  interface Window {
    TradingView: any;
  }
}
