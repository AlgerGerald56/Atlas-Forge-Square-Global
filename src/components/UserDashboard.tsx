import React, { useState } from 'react';
import { UserPortfolio, ActiveInvestment, Transaction, InvestmentPlan, MarketAsset, EmailNotification } from '../types';
import { TransactionHistory } from './TransactionHistory';
import {
  PieChart as PieIcon,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  CreditCard,
  PlusCircle,
  ExternalLink,
  ChevronRight,
  Zap,
  Lock,
  Download,
  Coins,
  LineChart,
  Gem,
  Landmark,
  User,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface UserDashboardProps {
  portfolio: UserPortfolio;
  setPortfolio: React.Dispatch<React.SetStateAction<UserPortfolio>>;
  plans: InvestmentPlan[];
  assets: MarketAsset[];
  onOpenAIAdvisor: () => void;
  onSendNotification?: (notif: EmailNotification) => void;
  userName?: string;
  userEmail?: string;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  portfolio,
  setPortfolio,
  plans,
  assets,
  onOpenAIAdvisor,
  onSendNotification,
  userName = 'Alexander Vance',
  userEmail = 'vance@atlasforgesquare.com'
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'vaults' | 'exchange' | 'transactions' | 'kyc' | 'profile'>('overview');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState<number>(10000);
  const [depositMethod, setDepositMethod] = useState<'USDT' | 'BTC' | 'ETH' | 'WIRE'>('USDT');

  // Withdrawal Modal State
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const [withdrawalAmount, setWithdrawalAmount] = useState<number>(5000);
  const [withdrawalMethod, setWithdrawalMethod] = useState<'USDT' | 'USDC' | 'BTC' | 'WIRE'>('USDT');
  const [withdrawalAddress, setWithdrawalAddress] = useState<string>('0x8f2a938e104b28120c4a921200084f9382104');

  const [buySymbol, setBuySymbol] = useState<string>('BTC/USD');
  const [buyAmountUsd, setBuyAmountUsd] = useState<number>(1000);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Selected Donut Category state
  const [hoveredAssetClass, setHoveredAssetClass] = useState<string | null>(null);

  // Recharts Chart Data for Equity Growth
  const equityGrowthData = [
    { date: 'Jul 01', balance: 95000 },
    { date: 'Jul 07', balance: 98400 },
    { date: 'Jul 14', balance: 102100 },
    { date: 'Jul 21', balance: 108500 },
    { date: 'Jul 28', balance: 116200 },
    { date: 'Aug 04', balance: portfolio.totalBalance }
  ];

  // DONUT CHART DATA - Asset Class Distribution (Crypto vs Stocks vs Commodities vs Cash)
  const cryptoVal = portfolio.holdings.filter((h) => h.type === 'crypto').reduce((sum, h) => sum + h.value, 0);
  const stockVal = portfolio.holdings.filter((h) => h.type === 'stock').reduce((sum, h) => sum + h.value, 0);
  const commodityVal = portfolio.holdings.filter((h) => h.type === 'commodity').reduce((sum, h) => sum + h.value, 0);
  const cashVal = portfolio.availableCash;

  const grandTotal = cryptoVal + stockVal + commodityVal + cashVal || 1;

  const assetClassData = [
    {
      name: 'Crypto Assets',
      type: 'crypto',
      value: cryptoVal,
      percent: parseFloat(((cryptoVal / grandTotal) * 100).toFixed(1)),
      color: '#F59E0B',
      icon: Coins,
      count: portfolio.holdings.filter((h) => h.type === 'crypto').length
    },
    {
      name: 'Equities & Stocks',
      type: 'stock',
      value: stockVal,
      percent: parseFloat(((stockVal / grandTotal) * 100).toFixed(1)),
      color: '#10B981',
      icon: LineChart,
      count: portfolio.holdings.filter((h) => h.type === 'stock').length
    },
    {
      name: 'Hard Commodities',
      type: 'commodity',
      value: commodityVal,
      percent: parseFloat(((commodityVal / grandTotal) * 100).toFixed(1)),
      color: '#3B82F6',
      icon: Gem,
      count: portfolio.holdings.filter((h) => h.type === 'commodity').length
    },
    {
      name: 'Cash Reserves',
      type: 'cash',
      value: cashVal,
      percent: parseFloat(((cashVal / grandTotal) * 100).toFixed(1)),
      color: '#8B5CF6',
      icon: Landmark,
      count: 1
    }
  ].filter((item) => item.value > 0);

  // Handle Deposit execution
  const handleExecuteDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTx: Transaction = {
      id: 'TX-' + Math.floor(100000 + Math.random() * 900000),
      type: 'deposit',
      amount: depositAmount,
      asset: depositMethod,
      status: 'Completed',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      txHash: '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6),
      method: `Direct ${depositMethod} Deposit`,
      notes: 'Verified inbound vault deposit credited'
    };

    setPortfolio((prev) => ({
      ...prev,
      totalBalance: prev.totalBalance + depositAmount,
      availableCash: prev.availableCash + depositAmount,
      transactions: [newTx, ...prev.transactions]
    }));

    if (onSendNotification) {
      onSendNotification({
        id: 'NOTIF-' + Math.floor(100000 + Math.random() * 900000),
        title: 'Deposit Confirmed & Credited',
        message: `Your inbound deposit of $${depositAmount.toLocaleString()} USD (${depositMethod}) has been verified and added to your uninvested vault reserves.`,
        type: 'deposit',
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        read: false,
        amount: depositAmount
      });
    }

    setShowDepositModal(false);
    showNotice(`Successfully deposited $${depositAmount.toLocaleString()} via ${depositMethod}! Email notification sent.`);
  };

  // Handle Withdrawal execution
  const handleExecuteWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawalAmount > portfolio.availableCash) {
      alert('Insufficient available uninvested cash balance for withdrawal.');
      return;
    }

    const newTx: Transaction = {
      id: 'TX-' + Math.floor(100000 + Math.random() * 900000),
      type: 'withdrawal',
      amount: withdrawalAmount,
      asset: withdrawalMethod,
      status: 'Completed',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      txHash: '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6),
      method: `Instant Vault ${withdrawalMethod} Withdrawal`,
      notes: `Disbursed to target destination: ${withdrawalAddress}`
    };

    setPortfolio((prev) => ({
      ...prev,
      totalBalance: prev.totalBalance - withdrawalAmount,
      availableCash: prev.availableCash - withdrawalAmount,
      transactions: [newTx, ...prev.transactions]
    }));

    if (onSendNotification) {
      onSendNotification({
        id: 'NOTIF-' + Math.floor(100000 + Math.random() * 900000),
        title: 'Withdrawal Disbursed',
        message: `Your withdrawal request of $${withdrawalAmount.toLocaleString()} USD via ${withdrawalMethod} has been processed and disbursed.`,
        type: 'withdrawal',
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        read: false,
        amount: withdrawalAmount
      });
    }

    setShowWithdrawalModal(false);
    showNotice(`Successfully processed withdrawal of $${withdrawalAmount.toLocaleString()} via ${withdrawalMethod}! Email notification sent.`);
  };

  // Handle Quick Order Exchange
  const handleExecuteTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (buyAmountUsd > portfolio.availableCash) {
      alert('Insufficient uninvested cash balance for this order.');
      return;
    }

    const targetAsset = assets.find((a) => a.symbol === buySymbol) || assets[0];
    const assetUnits = buyAmountUsd / targetAsset.price;

    const newTx: Transaction = {
      id: 'TX-' + Math.floor(100000 + Math.random() * 900000),
      type: 'buy',
      amount: buyAmountUsd,
      asset: `${assetUnits.toFixed(4)} ${targetAsset.symbol}`,
      status: 'Completed',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setPortfolio((prev) => ({
      ...prev,
      availableCash: prev.availableCash - buyAmountUsd,
      investedBalance: prev.investedBalance + buyAmountUsd,
      transactions: [newTx, ...prev.transactions]
    }));

    showNotice(`Executed Buy Order: ${assetUnits.toFixed(4)} ${targetAsset.symbol} for $${buyAmountUsd.toLocaleString()}!`);
  };

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  return (
    <div className="bg-[#0A0F1D] min-h-screen py-10 border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Action Notice Alert */}
        {actionNotice && (
          <div className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold animate-bounce">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{actionNotice}</span>
            </div>
            <button onClick={() => setActionNotice(null)} className="text-emerald-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Client Top Profile Summary */}
        <div className="bg-navy-card p-6 sm:p-8 rounded-2xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-0.5 shadow-xl shadow-amber-500/20 shrink-0">
              <div className="w-full h-full bg-[#0A0F1D] rounded-[14px] flex items-center justify-center font-cinzel font-black text-amber-300 text-2xl">
                AV
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-cinzel text-slate-100">Alexander Vance</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Tier 3 Verified
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Vault Account: <strong className="font-mono text-slate-300">AF-98402-CH</strong> • Tier: <strong className="text-amber-300">{portfolio.tierLevel}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowDepositModal(true)}
              className="gold-btn-gradient px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Vault Deposit</span>
            </button>

            <button
              onClick={() => setShowWithdrawalModal(true)}
              className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <ArrowUpRight className="w-4 h-4 text-rose-400" />
              <span>Vault Withdraw</span>
            </button>

            <button
              onClick={onOpenAIAdvisor}
              className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-4 py-2.5 rounded-xl text-xs font-bold border border-amber-500/30 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Rebalance</span>
            </button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: 'overview', label: 'Portfolio Overview' },
            { id: 'vaults', label: 'Active Vaults' },
            { id: 'exchange', label: 'Quick Exchange' },
            { id: 'transactions', label: 'Transaction Ledger' },
            { id: 'kyc', label: 'Security & Verification' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* 4 Core Financial Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-navy-card p-6 rounded-2xl border border-slate-800">
                <p className="text-xs uppercase font-semibold text-slate-400">Total Net Worth</p>
                <p className="text-2xl sm:text-3xl font-mono font-bold text-gold-gradient mt-2">
                  ${portfolio.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[11px] text-emerald-400 mt-1 font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +${portfolio.dailyProfit.toLocaleString()} 24h Profit
                </p>
              </div>

              <div className="bg-navy-card p-6 rounded-2xl border border-slate-800">
                <p className="text-xs uppercase font-semibold text-slate-400">Active Capital Invested</p>
                <p className="text-2xl sm:text-3xl font-mono font-bold text-slate-100 mt-2">
                  ${portfolio.investedBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[11px] text-amber-400 mt-1 font-medium">
                  2 Active Vault Tiers
                </p>
              </div>

              <div className="bg-navy-card p-6 rounded-2xl border border-slate-800">
                <p className="text-xs uppercase font-semibold text-slate-400">Uninvested Cash</p>
                <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400 mt-2">
                  ${portfolio.availableCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[11px] text-slate-400 mt-1 font-medium">
                  Ready for Order Execution
                </p>
              </div>

              <div className="bg-navy-card p-6 rounded-2xl border border-slate-800">
                <p className="text-xs uppercase font-semibold text-slate-400">Cumulative Earnings</p>
                <p className="text-2xl sm:text-3xl font-mono font-bold text-amber-300 mt-2">
                  ${portfolio.totalEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[11px] text-emerald-400 mt-1 font-medium">
                  +17.1% All-Time Yield
                </p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Equity Curve (Area Chart) */}
              <div className="lg:col-span-8 bg-navy-card p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold font-cinzel text-slate-100">
                      Portfolio Growth Trajectory
                    </h3>
                    <p className="text-xs text-slate-400">30-Day Matured Yield Accumulation</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
                    +31.4% 30d
                  </span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={equityGrowthData}>
                      <defs>
                        <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
                      <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#070B14', borderColor: '#D4AF37', borderRadius: '8px', color: '#fff' }}
                        formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Portfolio Value']}
                      />
                      <Area type="monotone" dataKey="balance" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#goldArea)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Asset Allocation Donut Chart */}
              <div className="lg:col-span-4 bg-navy-card p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-lg font-bold font-cinzel text-slate-100 flex items-center gap-2">
                      <PieIcon className="w-4 h-4 text-amber-400" />
                      <span>Asset Class Breakdown</span>
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      Recharts Donut
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Distribution across asset classes</p>
                </div>

                <div className="h-52 w-full relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetClassData}
                        cx="50%"
                        cy="50%"
                        innerRadius={62}
                        outerRadius={88}
                        paddingAngle={4}
                        cornerRadius={4}
                        dataKey="value"
                        onMouseEnter={(_, index) => setHoveredAssetClass(assetClassData[index].name)}
                        onMouseLeave={() => setHoveredAssetClass(null)}
                      >
                        {assetClassData.map((entry, index) => (
                          <Cell
                            key={`donut-cell-${index}`}
                            fill={entry.color}
                            stroke="#0A0F1D"
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#070B14',
                          borderColor: '#D4AF37',
                          borderRadius: '12px',
                          color: '#fff',
                          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                          fontSize: '12px'
                        }}
                        formatter={(val: any, name: any) => [
                          `$${Number(val).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
                          name
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Donut Center Label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                    <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                      {hoveredAssetClass || 'Total Value'}
                    </p>
                    <p className="text-base font-mono font-bold text-slate-100 mt-0.5">
                      {hoveredAssetClass
                        ? `$${(assetClassData.find((a) => a.name === hoveredAssetClass)?.value || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`
                        : `$${portfolio.totalBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                    </p>
                    <span className="text-[9px] font-mono text-emerald-400">
                      {hoveredAssetClass
                        ? `${assetClassData.find((a) => a.name === hoveredAssetClass)?.percent}% of Total`
                        : '100% Allocated'}
                    </span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                  {assetClassData.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={item.name}
                        onMouseEnter={() => setHoveredAssetClass(item.name)}
                        onMouseLeave={() => setHoveredAssetClass(null)}
                        className={`flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer ${
                          hoveredAssetClass === item.name
                            ? 'bg-slate-800/80 border border-slate-700'
                            : 'hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <IconComp className="w-3.5 h-3.5 text-slate-400" />
                          <span className="font-semibold text-slate-200 text-xs">{item.name}</span>
                        </div>

                        <div className="text-right font-mono">
                          <span className="font-bold text-slate-100 mr-2">
                            ${item.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </span>
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                            style={{ backgroundColor: `${item.color}20`, color: item.color }}
                          >
                            {item.percent}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Asset Class Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {assetClassData.map((ac) => {
                const IconC = ac.icon;
                return (
                  <div
                    key={ac.name}
                    className="p-5 rounded-2xl bg-navy-card border border-slate-800 hover:border-slate-700 transition-all space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <div
                        className="p-2 rounded-xl border"
                        style={{ backgroundColor: `${ac.color}15`, borderColor: `${ac.color}40`, color: ac.color }}
                      >
                        <IconC className="w-5 h-5" />
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${ac.color}20`, color: ac.color }}
                      >
                        {ac.percent}%
                      </span>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 font-medium">{ac.name}</p>
                      <p className="text-xl font-mono font-bold text-slate-100 mt-1">
                        ${ac.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-800/80">
                      <span>Holdings: {ac.count}</span>
                      <span className="text-emerald-400">Yield Generating</span>
                    </div>
                  </div>
                );
              })}
            </div>


          </div>
        )}

        {/* TAB 2: VAULTS */}
        {activeTab === 'vaults' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-cinzel text-slate-100">
                Active Tiered Vault Contracts
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.activeInvestments.map((inv) => (
                <div key={inv.id} className="bg-navy-card p-6 rounded-2xl border-gold-glow space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                        {inv.status} contract
                      </span>
                      <h4 className="text-xl font-bold font-cinzel text-slate-100 mt-2">{inv.planName}</h4>
                    </div>
                    <span className="font-mono text-sm text-slate-400">ID: {inv.id}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-3 bg-[#070B14] p-4 rounded-xl border border-slate-800 text-xs font-mono">
                    <div>
                      <p className="text-slate-400">Capital Locked</p>
                      <p className="text-base font-bold text-slate-100">${inv.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Yield Accrued</p>
                      <p className="text-base font-bold text-emerald-400">+${inv.currentYield.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Vault Cycle Progress</span>
                      <span>64% Matured</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-amber-600 w-[64%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EXCHANGE */}
        {activeTab === 'exchange' && (
          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 max-w-xl mx-auto space-y-6">
            <h3 className="text-xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Instant Market Order Execution
            </h3>

            <form onSubmit={handleExecuteTrade} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Asset to Acquire</label>
                <select
                  value={buySymbol}
                  onChange={(e) => setBuySymbol(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                >
                  {assets.map((a) => (
                    <option key={a.symbol} value={a.symbol}>
                      {a.name} ({a.symbol}) - ${a.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Amount (USD Cash Balance)</label>
                <input
                  type="number"
                  min={100}
                  max={portfolio.availableCash}
                  value={buyAmountUsd}
                  onChange={(e) => setBuyAmountUsd(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                />
                <p className="text-[11px] text-slate-400 mt-1">Available Cash: ${portfolio.availableCash.toLocaleString()}</p>
              </div>

              <button
                type="submit"
                className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer"
              >
                Execute Buy Order
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: TRANSACTIONS */}
        {activeTab === 'transactions' && (
          <TransactionHistory
            transactions={portfolio.transactions}
            onInitiateDeposit={() => setShowDepositModal(true)}
            onInitiateWithdrawal={() => setShowWithdrawalModal(true)}
            onInitiateTrade={() => setActiveTab('exchange')}
          />
        )}

        {/* TAB 5: SECURITY & KYC */}
        {activeTab === 'kyc' && (
          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 max-w-2xl mx-auto space-y-6">
            <h3 className="text-xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-400" />
              Security Governance & Verification
            </h3>

            <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Tier 3 Accredited Institutional Investor Verified</span>
              </div>
              <p className="text-xs text-slate-300">
                Your passport KYC and accredited wealth source checks are fully verified under FINMA & SEC regulations.
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-4 bg-[#070B14] rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-100">Multi-Factor Authenticator (2FA)</p>
                  <p className="text-slate-400 text-[11px]">Hardware Token Active</p>
                </div>
                <span className="text-emerald-400 font-bold">Enabled</span>
              </div>

              <div className="p-4 bg-[#070B14] rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-100">Cold Vault IP Whitelist</p>
                  <p className="text-slate-400 text-[11px]">Static Zurich IP Binding</p>
                </div>
                <span className="text-emerald-400 font-bold">Active</span>
              </div>
            </div>
          </div>
        )}

        {/* DEPOSIT MODAL */}
        {showDepositModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-[#0D1629] border border-amber-500/30 w-full max-w-md rounded-2xl p-6 space-y-6 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold font-cinzel text-slate-100">
                  Initiate Vault Deposit
                </h3>
                <button onClick={() => setShowDepositModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleExecuteDeposit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Deposit Currency</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['USDT', 'BTC', 'ETH', 'WIRE'] as const).map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setDepositMethod(m)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          depositMethod === m ? 'gold-btn-gradient font-black' : 'bg-slate-900 text-slate-300 border border-slate-800'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Deposit Amount (USD Value)</label>
                  <input
                    type="number"
                    min={500}
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-2 text-xs">
                  <p className="text-slate-400">Vault Deposit Address ({depositMethod}):</p>
                  <p className="font-mono text-amber-300 font-bold break-all">
                    {depositMethod === 'USDT' ? '0x8f2a938e104b28120c4a921200084f9382104' : depositMethod === 'BTC' ? 'bc1q98f2a938e104b28120c4a921200084f' : '0x3c1b772f9842100084f9382104'}
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer"
                >
                  Confirm & Credit Deposit
                </button>
              </form>
            </div>
          </div>
        )}

        {/* WITHDRAWAL MODAL */}
        {showWithdrawalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-[#0D1629] border border-rose-500/30 w-full max-w-md rounded-2xl p-6 space-y-6 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold font-cinzel text-slate-100">
                  Initiate Vault Withdrawal
                </h3>
                <button onClick={() => setShowWithdrawalModal(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleExecuteWithdrawal} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Disbursement Channel</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['USDT', 'USDC', 'BTC', 'WIRE'] as const).map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setWithdrawalMethod(m)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          withdrawalMethod === m ? 'bg-rose-500 text-white font-black' : 'bg-slate-900 text-slate-300 border border-slate-800'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">Withdrawal Amount ($ USD)</label>
                    <span className="text-[11px] text-slate-400 font-mono">
                      Available: <strong className="text-emerald-400">${portfolio.availableCash.toLocaleString()}</strong>
                    </span>
                  </div>
                  <input
                    type="number"
                    min={100}
                    max={portfolio.availableCash}
                    value={withdrawalAmount}
                    onChange={(e) => setWithdrawalAmount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Destination Address / IBAN</label>
                  <input
                    type="text"
                    value={withdrawalAddress}
                    onChange={(e) => setWithdrawalAddress(e.target.value)}
                    placeholder="Enter wallet address or IBAN"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Clearing Fee:</span>
                    <span className="text-emerald-400 font-bold">$0.00 (Tier 3 Waived)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Processing:</span>
                    <span className="text-slate-200 font-bold">Instant (Under 15 mins)</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-500 to-rose-700 hover:from-rose-600 hover:to-rose-800 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer"
                >
                  Disburse Vault Funds
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
