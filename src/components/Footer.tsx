import React, { useState } from 'react';
import { Shield, ArrowRight, CheckCircle2, Globe, Lock, Mail } from 'lucide-react';
import { NavTab } from '../types';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) setSubscribed(true);
  };

  return (
    <footer className="bg-[#050811] text-slate-400 border-t border-amber-500/20 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 p-0.5">
                <div className="w-full h-full bg-[#0A0F1D] rounded-[6px] flex items-center justify-center text-amber-400">
                  <Shield className="w-4 h-4" />
                </div>
              </div>
              <span className="font-cinzel text-lg font-bold text-silver-gold">
                ATLAS FORGE SQUARE
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Smart Global Investing engineered for accredited high-net-worth individuals, institutional funds, and family offices seeking delta-neutral yield compounding and capital preservation.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-300 font-mono">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>100% Insured Cold-Storage Vault Infrastructure</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-slate-200 font-bold text-sm tracking-wider uppercase">
              Platform Terminal
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Platform Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('markets')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Live Trading Terminal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('plans')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Tiered Wealth Vaults
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Institutional Governance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Knowledge Base & FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  24/7 Wealth Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-cinzel text-slate-200 font-bold text-sm tracking-wider uppercase">
              Sovereign Wealth Intelligence
            </h4>
            <p className="text-slate-400 text-xs">
              Subscribe to our bi-weekly quantitative market outlook and liquidity report.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Institutional Market Report Subscribed</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="partner@familyoffice.ch"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full gold-btn-gradient py-2.5 rounded-xl font-bold uppercase tracking-wider text-[11px] shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request Market Intelligence</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Regulatory Disclosures & Netlify Build Note */}
        <div className="space-y-4 text-[11px] text-slate-500 leading-relaxed">
          <p>
            <strong>Regulatory Disclaimer:</strong> Atlas Forge Square – Smart Global Investing operates through accredited liquidity partners across Switzerland (FINMA regulatory framework), Singapore (MAS guidance), and the United States (SEC & CFTC registered venues). Yield target projections are generated using historical quantitative arbitrage models and delta-neutral options collars. Principal capital is backed by the Reserve Guarantee Fund (RCF).
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-900 text-slate-400">
            <p>© {new Date().getFullYear()} Atlas Forge Square Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4 text-slate-400">
              <span className="hover:text-amber-300 cursor-pointer">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-amber-300 cursor-pointer">Terms of Custody</span>
              <span>•</span>
              <span className="hover:text-amber-300 cursor-pointer">SOC-2 Type II Audit</span>
              <span>•</span>
              <span className="text-emerald-400 font-mono font-semibold">Netlify Compatible Build</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
