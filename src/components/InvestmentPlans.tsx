import React, { useState } from 'react';
import { InvestmentPlan } from '../types';
import { Check, ShieldCheck, Zap, Calculator, ArrowUpRight, DollarSign, Clock, Lock } from 'lucide-react';

interface InvestmentPlansProps {
  plans: InvestmentPlan[];
  onSelectPlan: (plan: InvestmentPlan, depositAmount: number) => void;
}

export const InvestmentPlans: React.FC<InvestmentPlansProps> = ({ plans, onSelectPlan }) => {
  const [calculatorDeposit, setCalculatorDeposit] = useState<number>(25000);
  const [calculatorMonths, setCalculatorMonths] = useState<number>(6);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('global-growth');

  // Find corresponding plan for calculator deposit
  const currentPlan = plans.find((p) => {
    return calculatorDeposit >= p.minDeposit && calculatorDeposit <= p.maxDeposit;
  }) || plans[plans.length - 1];

  // Calculate compound earnings
  const monthlyRate = currentPlan.monthlyRoi / 100;
  const projectedTotal = Math.round(calculatorDeposit * Math.pow(1 + monthlyRate, calculatorMonths));
  const netProfit = projectedTotal - calculatorDeposit;

  return (
    <div id="plans-section" className="bg-[#0A0F1D] py-20 border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Tiered Wealth Vaults
          </div>
          <h2 className="text-3xl sm:text-5xl font-cinzel font-bold text-silver-gold">
            Institutional Yield Tiers
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Algorithmic delta-neutral strategies underwritten by physical asset reserves and 100% capital protection guarantees.
          </p>
        </div>

        {/* Interactive Compound Yield Calculator */}
        <div className="bg-navy-card rounded-2xl border-gold-glow p-6 sm:p-10 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-amber-500/10 pointer-events-none">
            <Calculator className="w-64 h-64 -mr-16 -mt-16" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Slider Inputs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-400" />
                <h3 className="text-xl font-bold text-slate-100 font-cinzel">
                  Interactive Yield & Compound Growth Simulator
                </h3>
              </div>

              {/* Deposit Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <label className="text-slate-300 font-medium">Initial Vault Deposit</label>
                  <span className="font-mono text-xl font-bold text-gold-gradient">
                    ${calculatorDeposit.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={500000}
                  step={500}
                  value={calculatorDeposit}
                  onChange={(e) => setCalculatorDeposit(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>$500</span>
                  <span>$50,000</span>
                  <span>$250,000</span>
                  <span>$500,000+</span>
                </div>
              </div>

              {/* Duration Buttons */}
              <div className="space-y-3">
                <label className="text-slate-300 font-medium text-sm block">Investment Horizon</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 3, 6, 12].map((m) => (
                    <button
                      key={m}
                      onClick={() => setCalculatorMonths(m)}
                      className={`py-2.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                        calculatorMonths === m
                          ? 'gold-btn-gradient font-black shadow-md'
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      {m} {m === 1 ? 'Month' : 'Months'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Matched Plan Pill */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Matched Vault Tier:</span>
                <span className="font-bold text-amber-300 uppercase tracking-wide">
                  {currentPlan.name} ({currentPlan.monthlyRoi}% Monthly)
                </span>
              </div>
            </div>

            {/* Projected Returns Display */}
            <div className="lg:col-span-5 bg-[#070B14] p-6 rounded-xl border border-amber-500/30 space-y-5">
              <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold border-b border-slate-800 pb-3">
                Projected Yield Breakdown
              </h4>

              <div className="space-y-3 font-mono">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Principal Deposit</span>
                  <span className="text-slate-200 font-bold">${calculatorDeposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Monthly ROI Target</span>
                  <span className="text-emerald-400 font-bold">+{currentPlan.monthlyRoi}% / mo</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Net Compounded Growth</span>
                  <span className="text-emerald-400 font-bold">+${netProfit.toLocaleString()}</span>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-slate-200 font-sans">Total Matured Value</span>
                  <span className="text-2xl font-black text-gold-gradient">
                    ${projectedTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onSelectPlan(currentPlan, calculatorDeposit)}
                className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black tracking-wider uppercase shadow-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Initiate Vault Deposit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>100% Capital Principal Protected by RCF Vault</span>
              </div>
            </div>

          </div>
        </div>

        {/* Investment Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const isFeatured = plan.id === 'private-wealth';

            return (
              <div
                key={plan.id}
                className={`bg-navy-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative ${
                  isFeatured
                    ? 'border-2 border-amber-400 shadow-2xl shadow-amber-500/20 scale-105 z-20'
                    : 'border border-slate-800 hover:border-amber-500/40 hover:-translate-y-1'
                }`}
              >
                {/* Badge */}
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-black text-[10px] uppercase px-3 py-1 rounded-full shadow-md tracking-wider">
                    Most Popular HNW Tier
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {plan.badge}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {plan.durationDays} Days
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-cinzel text-slate-100 mb-2">
                    {plan.name}
                  </h3>

                  {/* Monthly ROI */}
                  <div className="my-4 py-3 px-4 rounded-xl bg-[#070B14] border border-slate-800 text-center">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Target Monthly Return
                    </p>
                    <p className="text-3xl font-mono font-black text-gold-gradient mt-0.5">
                      {plan.monthlyRoi}%
                    </p>
                    <p className="text-[10px] text-emerald-400 mt-0.5 font-medium">
                      Daily Compound Accreditation
                    </p>
                  </div>

                  <div className="space-y-2 text-xs font-mono text-slate-300 mb-6 border-b border-slate-800 pb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Min Deposit:</span>
                      <span className="font-bold text-slate-100">${plan.minDeposit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Max Deposit:</span>
                      <span className="font-bold text-slate-100">${plan.maxDeposit.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Features checklist */}
                  <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    onClick={() => onSelectPlan(plan, plan.minDeposit)}
                    className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isFeatured
                        ? 'gold-btn-gradient shadow-lg font-black'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                    }`}
                  >
                    Select {plan.name.split(' ')[0]}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
