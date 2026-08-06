import React from 'react';
import { GLOBAL_OFFICES } from '../data/mockData';
import { Shield, Lock, Award, Building, Globe, CheckCircle2, FileCheck, Layers, Users } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div id="about-section" className="bg-[#0D1629] py-20 border-b border-amber-500/10 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Building className="w-3.5 h-3.5" />
            Institutional Governance & Philosophy
          </div>
          <h2 className="text-3xl sm:text-5xl font-cinzel font-bold text-silver-gold">
            The Pinnacle of Global Wealth Management
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Atlas Forge Square unifies Swiss private banking precision, quantitative algorithmic trading, and cryptographic reserve audits to deliver steady, uncorrelated returns.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-cinzel text-slate-100">
              100% Institutional Cold Custody
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              All digital assets are vaulted in offline air-gapped HSM infrastructure underwritten by $250M in Lloyd’s of London insurance coverage with multi-signature governance.
            </p>
          </div>

          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-cinzel text-slate-100">
              Delta-Neutral Arbitrage
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our proprietary quantitative engine executes cross-venue arbitrage spreads and covered option collars, generating yield insulated from directional market crashes.
            </p>
          </div>

          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-cinzel text-slate-100">
              Reserve Capital Guarantee
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every investment tier is backed 1:1 by our over-collateralized Reserve Guarantee Vault, ensuring complete principal refund upon maturity.
            </p>
          </div>
        </div>

        {/* Global Office Presence Grid */}
        <div className="bg-navy-card rounded-2xl p-8 border border-slate-800 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <h3 className="text-2xl font-bold font-cinzel text-slate-100">
                Global Financial Hubs
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Licensed and operating across primary global sovereign financial jurisdictions.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
              <Globe className="w-4 h-4" />
              <span>Multi-Jurisdictional Compliance Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GLOBAL_OFFICES.map((office) => (
              <div key={office.city} className="bg-[#070B14] p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-bold font-cinzel text-gold-gradient">
                    {office.city}
                  </h4>
                  {office.isHeadquarters && (
                    <span className="text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                      Global HQ
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 font-mono">{office.country}</p>
                <p className="text-xs text-slate-300 leading-snug">{office.address}</p>
                <p className="text-xs font-mono text-amber-400 pt-2 border-t border-slate-800/80">
                  {office.phone}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
