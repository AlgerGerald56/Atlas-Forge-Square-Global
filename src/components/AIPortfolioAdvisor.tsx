import React, { useState } from 'react';
import { X, Sparkles, Brain, CheckCircle2, ArrowRight, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';

interface AIPortfolioAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPlan?: (planName: string, deposit: number) => void;
}

export const AIPortfolioAdvisor: React.FC<AIPortfolioAdvisorProps> = ({
  isOpen,
  onClose,
  onApplyPlan
}) => {
  const [depositAmount, setDepositAmount] = useState<number>(50000);
  const [investmentGoal, setInvestmentGoal] = useState<string>('Capital Preservation & Passive Income');
  const [riskProfile, setRiskProfile] = useState<'Conservative' | 'Balanced' | 'Aggressive'>('Balanced');
  const [timeframeMonths, setTimeframeMonths] = useState<number>(12);

  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleGenerateRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          depositAmount,
          investmentGoal,
          riskProfile,
          timeframeMonths
        })
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('AI Advisor error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1629] border border-amber-500/40 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#070B14] p-6 border-b border-slate-800 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center">
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-cinzel text-silver-gold">
                Atlas AI Portfolio Copilot
              </h3>
              <p className="text-xs text-slate-400">
                Powered by Gemini Quantitative Intelligence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white border border-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!result ? (
            <form onSubmit={handleGenerateRecommendation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Initial Capital Deposit (USD)
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={1000}
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Risk Profile Strategy
                  </label>
                  <select
                    value={riskProfile}
                    onChange={(e) => setRiskProfile(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 font-mono"
                  >
                    <option value="Conservative">Conservative (Low Volatility / Capital Protection)</option>
                    <option value="Balanced">Balanced Growth (Optimized Yield & Hedging)</option>
                    <option value="Aggressive">Aggressive Growth (Max Arbitrage Compound)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Primary Wealth Objective
                </label>
                <input
                  type="text"
                  value={investmentGoal}
                  onChange={(e) => setInvestmentGoal(e.target.value)}
                  placeholder="e.g. Early Retirement Fund, Sovereign Trust Accumulation"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Investment Duration (Months)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 12, 24].map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setTimeframeMonths(m)}
                      className={`py-2 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                        timeframeMonths === m ? 'gold-btn-gradient font-black' : 'bg-slate-900 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Analyzing Quantitative Models...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>Generate AI Asset Allocation Plan</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Result Screen */
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider font-bold text-amber-300">
                    Recommended Vault Tier
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-bold">
                    {result.recommendedPlan}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  {result.summary}
                </p>
              </div>

              {/* Allocation Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Recommended Asset Weighting
                </h4>
                <div className="space-y-2 font-mono text-xs">
                  {result.recommendedAllocation?.map((alloc: any, i: number) => (
                    <div key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-200 font-semibold">{alloc.category}</span>
                      <span className="font-bold text-gold-gradient">{alloc.percent}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Insights */}
              <div className="space-y-2 text-xs text-slate-300">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Strategist Execution Notes
                </h4>
                <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                  {result.keyInsights?.map((ins: string, i: number) => (
                    <li key={i}>{ins}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setResult(null)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 py-3 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Recalculate
                </button>
                <button
                  onClick={() => {
                    onApplyPlan?.(result.recommendedPlan, depositAmount);
                    onClose();
                  }}
                  className="flex-1 gold-btn-gradient py-3 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply Strategy</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
