import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { MarketAsset } from '../types';

interface LiveTickerProps {
  assets: MarketAsset[];
  onSelectSymbol: (symbol: string) => void;
}

export const LiveTicker: React.FC<LiveTickerProps> = ({ assets, onSelectSymbol }) => {
  return (
    <div className="bg-[#070B14] border-b border-amber-500/15 py-2 px-4 overflow-hidden select-none text-xs text-slate-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-amber-400 font-semibold uppercase tracking-wider shrink-0 text-[11px]">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Live Markets
        </div>

        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-1 scroll-smooth">
          {assets.map((asset) => {
            const isPositive = asset.change24h >= 0;
            return (
              <button
                key={asset.symbol}
                onClick={() => onSelectSymbol(asset.symbol)}
                className="flex items-center gap-2.5 shrink-0 bg-slate-900/60 hover:bg-slate-800/80 px-2.5 py-1 rounded border border-slate-800/80 hover:border-amber-500/40 transition-all cursor-pointer group"
              >
                <span className="font-bold text-slate-200 group-hover:text-amber-300 transition-colors">
                  {asset.symbol}
                </span>
                <span className="font-mono text-slate-100 font-medium">
                  ${asset.price < 10 ? asset.price.toFixed(2) : asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className={`flex items-center font-mono font-semibold text-[11px] ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2 text-slate-400 text-[11px] shrink-0 font-medium border-l border-slate-800 pl-4">
          <span>Global Volatility Index: <strong className="text-amber-300">14.2 (Low)</strong></span>
        </div>
      </div>
    </div>
  );
};
