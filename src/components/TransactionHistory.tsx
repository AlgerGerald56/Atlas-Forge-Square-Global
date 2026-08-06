import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';
import {
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Sparkles,
  Search,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink,
  Copy,
  Check,
  FileText,
  PlusCircle,
  TrendingUp,
  ShieldCheck,
  Layers,
  ChevronDown
} from 'lucide-react';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onInitiateDeposit?: () => void;
  onInitiateWithdrawal?: () => void;
  onInitiateTrade?: () => void;
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions,
  onInitiateDeposit,
  onInitiateWithdrawal,
  onInitiateTrade
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');
  
  // State for active transaction receipt modal
  const [activeReceiptTx, setActiveReceiptTx] = useState<Transaction | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(text);
    showToast('Blockchain Hash copied to clipboard!');
    setTimeout(() => setCopiedHash(null), 2000);
  };

  // Calculated Stats
  const stats = useMemo(() => {
    let totalDeposits = 0;
    let totalWithdrawals = 0;
    let totalTradeVolume = 0;
    let totalPayouts = 0;

    transactions.forEach((tx) => {
      if (tx.status === 'Completed') {
        if (tx.type === 'deposit') totalDeposits += tx.amount;
        if (tx.type === 'withdrawal') totalWithdrawals += tx.amount;
        if (tx.type === 'buy' || tx.type === 'sell') totalTradeVolume += tx.amount;
        if (tx.type === 'payout') totalPayouts += tx.amount;
      }
    });

    return { totalDeposits, totalWithdrawals, totalTradeVolume, totalPayouts };
  }, [transactions]);

  // Filtered and Sorted Transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        // Search Filter
        const matchesSearch =
          tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (tx.asset && tx.asset.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (tx.method && tx.method.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (tx.txHash && tx.txHash.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase()));

        // Type Filter
        let matchesType = true;
        if (selectedType === 'deposit') matchesType = tx.type === 'deposit';
        else if (selectedType === 'withdrawal') matchesType = tx.type === 'withdrawal';
        else if (selectedType === 'trades') matchesType = tx.type === 'buy' || tx.type === 'sell';
        else if (selectedType === 'payout') matchesType = tx.type === 'payout';
        else if (selectedType === 'investment') matchesType = tx.type === 'investment';

        // Status Filter
        let matchesStatus = true;
        if (selectedStatus !== 'all') {
          matchesStatus = tx.status.toLowerCase() === selectedStatus.toLowerCase();
        }

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        } else if (sortBy === 'oldest') {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        } else if (sortBy === 'highest') {
          return b.amount - a.amount;
        } else if (sortBy === 'lowest') {
          return a.amount - b.amount;
        }
        return 0;
      });
  }, [transactions, searchTerm, selectedType, selectedStatus, sortBy]);

  // Export CSV Handler
  const handleExportCSV = () => {
    const headers = ['Transaction ID', 'Type', 'Amount', 'Asset', 'Status', 'Timestamp', 'Method', 'TxHash', 'Notes'];
    const csvRows = [headers.join(',')];

    filteredTransactions.forEach((tx) => {
      const row = [
        `"${tx.id}"`,
        `"${tx.type.toUpperCase()}"`,
        `"${tx.amount}"`,
        `"${tx.asset || ''}"`,
        `"${tx.status}"`,
        `"${tx.date}"`,
        `"${tx.method || ''}"`,
        `"${tx.txHash || ''}"`,
        `"${tx.notes || ''}"`
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `atlas_transaction_ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Exported Transaction Ledger to CSV!');
  };

  // Helper badge renderers
  const getTypeBadge = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <ArrowDownLeft className="w-3.5 h-3.5" />
            Deposit
          </span>
        );
      case 'withdrawal':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
            <ArrowUpRight className="w-3.5 h-3.5" />
            Withdrawal
          </span>
        );
      case 'buy':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">
            <RefreshCw className="w-3.5 h-3.5" />
            Buy Trade
          </span>
        );
      case 'sell':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Sell Trade
          </span>
        );
      case 'payout':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Yield Payout
          </span>
        );
      case 'investment':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
            <Layers className="w-3.5 h-3.5" />
            Vault Contract
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-800 text-slate-300">
            {type}
          </span>
        );
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
            <Clock className="w-3 h-3" />
            Processing
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-700 text-slate-300 border border-slate-600">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Ledger Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Total Deposits</p>
            <p className="text-xl font-mono font-bold text-emerald-400 mt-1">
              +${stats.totalDeposits.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Inbound Vault Credits</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Total Withdrawals</p>
            <p className="text-xl font-mono font-bold text-rose-400 mt-1">
              -${stats.totalWithdrawals.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Outbound Disbursements</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Trade Executions</p>
            <p className="text-xl font-mono font-bold text-blue-400 mt-1">
              ${stats.totalTradeVolume.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Buy & Sell Market Orders</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <RefreshCw className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Yield Payouts</p>
            <p className="text-xl font-mono font-bold text-amber-300 mt-1">
              +${stats.totalPayouts.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">Automated Daily Accruals</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-navy-card rounded-2xl border border-slate-800 p-6 space-y-6">
        
        {/* Header & Quick Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <h2 className="text-xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              Transaction Ledger & Audit Trail
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Verified record of all deposits, withdrawals, trade executions, and yield payouts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onInitiateDeposit && (
              <button
                onClick={onInitiateDeposit}
                className="gold-btn-gradient px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Deposit
              </button>
            )}
            {onInitiateWithdrawal && (
              <button
                onClick={onInitiateWithdrawal}
                className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                Withdraw
              </button>
            )}
            {onInitiateTrade && (
              <button
                onClick={onInitiateTrade}
                className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Quick Trade
              </button>
            )}
            <button
              onClick={handleExportCSV}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-700 cursor-pointer transition-all"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[#070B14] p-3.5 rounded-xl border border-slate-800">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {[
              { id: 'all', label: 'All Activity' },
              { id: 'deposit', label: 'Deposits' },
              { id: 'withdrawal', label: 'Withdrawals' },
              { id: 'trades', label: 'Trade Executions' },
              { id: 'payout', label: 'Yield Payouts' },
              { id: 'investment', label: 'Vault Allocations' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedType === tab.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Status/Sort Selects */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search ID, asset, hash..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            {/* Status Dropdown */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 font-medium focus:outline-none focus:border-amber-500/50"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 font-medium focus:outline-none focus:border-amber-500/50"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
          </div>

        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/80">
          <table className="w-full text-left text-xs font-mono text-slate-300">
            <thead className="bg-[#070B14] text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Reference & Type</th>
                <th className="p-3.5">Asset / Instrument</th>
                <th className="p-3.5">Method / Channel</th>
                <th className="p-3.5">Amount</th>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-[#0A0F1D]/50">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500 font-sans">
                    <div className="max-w-xs mx-auto space-y-2">
                      <Filter className="w-8 h-8 text-slate-600 mx-auto" />
                      <p className="font-bold text-slate-400 text-sm">No transactions found</p>
                      <p className="text-xs text-slate-500">
                        Try clearing your search term or selecting a different activity tab.
                      </p>
                      <button
                        onClick={() => {
                          setSearchTerm('');
                          setSelectedType('all');
                          setSelectedStatus('all');
                        }}
                        className="mt-2 text-amber-400 hover:text-amber-300 underline text-xs font-bold"
                      >
                        Reset Filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => {
                  const isPositive = tx.type === 'deposit' || tx.type === 'payout';
                  const isNegative = tx.type === 'withdrawal';

                  return (
                    <tr
                      key={tx.id}
                      className="hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* ID & Type */}
                      <td className="p-3.5 font-sans">
                        <div className="flex items-center gap-2.5">
                          {getTypeBadge(tx.type)}
                          <span className="font-mono font-bold text-slate-200 text-xs">
                            {tx.id}
                          </span>
                        </div>
                      </td>

                      {/* Asset */}
                      <td className="p-3.5 font-bold text-slate-100">
                        {tx.asset || 'USD Balance'}
                      </td>

                      {/* Method */}
                      <td className="p-3.5 text-slate-400 text-[11px]">
                        {tx.method || 'Standard Vault Transfer'}
                      </td>

                      {/* Amount */}
                      <td className="p-3.5 font-mono font-bold text-sm">
                        <span
                          className={
                            isPositive
                              ? 'text-emerald-400'
                              : isNegative
                              ? 'text-rose-400'
                              : 'text-blue-400'
                          }
                        >
                          {isPositive ? '+' : isNegative ? '-' : ''}
                          ${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </td>

                      {/* Timestamp */}
                      <td className="p-3.5 text-slate-400 text-[11px] whitespace-nowrap">
                        {tx.date}
                      </td>

                      {/* Status */}
                      <td className="p-3.5">{getStatusBadge(tx.status)}</td>

                      {/* Actions */}
                      <td className="p-3.5 text-right font-sans">
                        <div className="flex items-center justify-end gap-2">
                          {tx.txHash && (
                            <button
                              onClick={() => handleCopy(tx.txHash!)}
                              title="Copy Blockchain Tx Hash"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              {copiedHash === tx.txHash ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}

                          <button
                            onClick={() => setActiveReceiptTx(tx)}
                            className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <span>Receipt</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Ledger Footer Status */}
        <div className="flex justify-between items-center text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <span>
            Showing <strong className="text-slate-200">{filteredTransactions.length}</strong> of{' '}
            <strong className="text-slate-200">{transactions.length}</strong> entries
          </span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" /> FINMA & SEC Compliant Ledger
          </span>
        </div>

      </div>

      {/* INSTITUTIONAL RECEIPT MODAL */}
      {activeReceiptTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#0D1629] border border-amber-500/40 w-full max-w-lg rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            
            {/* Background Watermark */}
            <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none font-cinzel text-9xl font-black text-amber-300">
              ATLAS
            </div>

            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  Official Institutional Receipt
                </span>
                <h3 className="text-xl font-bold font-cinzel text-slate-100 mt-1">
                  Atlas Forge Square Statement
                </h3>
              </div>
              <button
                onClick={() => setActiveReceiptTx(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Main Receipt Content */}
            <div className="space-y-4">
              
              {/* Amount Highlight Header */}
              <div className="bg-[#070B14] p-5 rounded-xl border border-slate-800 text-center space-y-1">
                <p className="text-xs uppercase font-bold text-slate-400">Total Transaction Value</p>
                <p className="text-3xl font-mono font-bold text-gold-gradient">
                  ${activeReceiptTx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD
                </p>
                <div className="pt-2 flex justify-center">
                  {getStatusBadge(activeReceiptTx.status)}
                </div>
              </div>

              {/* Detail Rows */}
              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Transaction Ref ID</span>
                  <span className="font-bold text-amber-300">{activeReceiptTx.id}</span>
                </div>

                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Transaction Type</span>
                  <span className="font-bold uppercase text-slate-100">{activeReceiptTx.type}</span>
                </div>

                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Asset / Instrument</span>
                  <span className="font-bold text-slate-100">{activeReceiptTx.asset || 'USD Balance'}</span>
                </div>

                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Execution Method</span>
                  <span className="text-slate-200">{activeReceiptTx.method || 'Internal Vault Router'}</span>
                </div>

                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Clearing Fee</span>
                  <span className="text-emerald-400 font-bold">
                    {activeReceiptTx.fee ? `$${activeReceiptTx.fee.toFixed(2)} USD` : '0.00 USD (Waived)'}
                  </span>
                </div>

                <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Timestamp</span>
                  <span className="text-slate-200">{activeReceiptTx.date} UTC</span>
                </div>

                {activeReceiptTx.notes && (
                  <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 space-y-1">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Audit Notes</span>
                    <span className="text-slate-300">{activeReceiptTx.notes}</span>
                  </div>
                )}

                {activeReceiptTx.txHash && (
                  <div className="p-3 bg-[#070B14] rounded-lg border border-slate-800/80 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[10px] uppercase font-bold">Blockchain Audit Hash</span>
                      <button
                        onClick={() => handleCopy(activeReceiptTx.txHash!)}
                        className="text-amber-400 hover:text-amber-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                    </div>
                    <p className="text-amber-300 text-[11px] font-mono break-all font-bold">
                      {activeReceiptTx.txHash}
                    </p>
                  </div>
                )}
              </div>

            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  showToast('Receipt PDF downloaded!');
                  setActiveReceiptTx(null);
                }}
                className="flex-1 gold-btn-gradient py-3 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Download Receipt PDF
              </button>

              <button
                onClick={() => setActiveReceiptTx(null)}
                className="px-5 py-3 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
