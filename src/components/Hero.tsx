import React from 'react';
import { ShieldCheck, ArrowRight, TrendingUp, Sparkles, Lock, Award, Globe, LineChart } from 'lucide-react';
import { NavTab } from '../types';

interface HeroProps {
  onNavigate: (tab: NavTab) => void;
  onOpenAIAdvisor: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenAIAdvisor, onOpenAuth }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0A0F1D] via-[#0D1629] to-[#0A0F1D] pt-12 pb-20 border-b border-amber-500/10">
      
      {/* Background Decorative Gold Radial Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-blue-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Metallic Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 backdrop-blur-md shadow-lg shadow-amber-500/5">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
            </span>
            <span className="text-xs font-semibold text-amber-300 tracking-wide">
              Atlas Apex Yield Engine 4.2 Launched
            </span>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 bg-amber-400 text-slate-950 font-bold rounded">
              25.5% ROI
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-cinzel font-extrabold tracking-tight leading-[1.1] text-silver-gold">
            SMART GLOBAL INVESTING FOR <br />
            <span className="text-gold-gradient drop-shadow-sm">
              SOVEREIGN WEALTH & GROWTH
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Institutional multi-asset wealth management fusing AI quantitative arbitrage, blue-chip equities, and real-world digital asset vaults with 100% principal capital protection.
          </p>

          {/* Action Button Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('plans')}
              className="w-full sm:w-auto gold-btn-gradient px-8 py-4 rounded-xl text-sm font-extrabold tracking-wider uppercase shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Explore Yield Vaults</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('markets')}
              className="w-full sm:w-auto bg-slate-900/90 hover:bg-slate-800 text-slate-200 px-7 py-4 rounded-xl text-sm font-bold border border-slate-700 hover:border-amber-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <LineChart className="w-4 h-4 text-amber-400" />
              <span>Live Trading Terminal</span>
            </button>

            <button
              onClick={onOpenAIAdvisor}
              className="w-full sm:w-auto bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-6 py-4 rounded-xl text-sm font-bold border border-amber-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <span>AI Investment Copilot</span>
            </button>
          </div>

          {/* Security Certifications Marquee Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-slate-400 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>100% Insured Cold Storage</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              <span>FINMA & SEC Regulated Partners</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-amber-400" />
              <span>140+ Jurisdictions Supported</span>
            </div>
          </div>

        </div>

        {/* Platform Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition-all">
            <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
              Assets Under Custody
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-gold-gradient mt-2">
              $4.85B+
            </p>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3" /> +18.4% QoQ Growth
            </p>
          </div>

          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition-all">
            <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
              Daily Yield Paid Out
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-slate-100 mt-2">
              $1.42M
            </p>
            <p className="text-[11px] text-amber-400 mt-1 font-medium">
              99.98% Automated Settlement
            </p>
          </div>

          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition-all">
            <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
              Capital Reserve Ratio
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400 mt-2">
              142.5%
            </p>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              Over-Collateralized Protection
            </p>
          </div>

          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 transition-all">
            <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
              Global Investor Base
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-slate-100 mt-2">
              68,400+
            </p>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              Accredited HNWIs & Funds
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
