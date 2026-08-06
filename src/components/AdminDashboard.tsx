import React, { useState } from 'react';
import { UserProfile, Transaction, InvestmentPlan, EmailNotification, UserPortfolio } from '../types';
import {
  ShieldAlert,
  Users,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  Edit3,
  PlusCircle,
  Search,
  Filter,
  ShieldCheck,
  Mail,
  Zap,
  RefreshCw,
  Layers
} from 'lucide-react';

interface AdminDashboardProps {
  users: UserProfile[];
  setUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  portfolio: UserPortfolio;
  setPortfolio: React.Dispatch<React.SetStateAction<UserPortfolio>>;
  plans: InvestmentPlan[];
  setPlans: React.Dispatch<React.SetStateAction<InvestmentPlan[]>>;
  onSendNotification: (notif: EmailNotification) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  users,
  setUsers,
  portfolio,
  setPortfolio,
  plans,
  setPlans,
  onSendNotification
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'requests' | 'plans' | 'broadcast'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Custom User Balance Modal
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<UserProfile | null>(null);
  const [editBalanceAmount, setEditBalanceAmount] = useState<number>(10000);

  // Email Broadcast Form
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastRecipient, setBroadcastRecipient] = useState('all');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Filtered Users
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.accountNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pending Transactions for Admin Approval
  const pendingTransactions = portfolio.transactions.filter((tx) => tx.status === 'Processing' || tx.status === 'Pending');

  // Handle Approve Transaction
  const handleApproveTx = (txId: string) => {
    setPortfolio((prev) => ({
      ...prev,
      transactions: prev.transactions.map((tx) =>
        tx.id === txId ? { ...tx, status: 'Completed' as const } : tx
      )
    }));

    const targetTx = portfolio.transactions.find((tx) => tx.id === txId);
    if (targetTx) {
      onSendNotification({
        id: 'NOTIF-' + Math.floor(100000 + Math.random() * 900000),
        title: `Admin Approved: ${targetTx.type.toUpperCase()}`,
        message: `Your ${targetTx.type} request of $${targetTx.amount.toLocaleString()} USD (Ref: ${targetTx.id}) was reviewed and officially approved by Platform Admin.`,
        type: targetTx.type === 'deposit' ? 'deposit' : 'withdrawal',
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        read: false,
        amount: targetTx.amount
      });
    }

    showNotice(`Approved transaction ${txId} and dispatched email notification!`);
  };

  // Handle Reject Transaction
  const handleRejectTx = (txId: string) => {
    setPortfolio((prev) => ({
      ...prev,
      transactions: prev.transactions.map((tx) =>
        tx.id === txId ? { ...tx, status: 'Pending' as const } : tx
      )
    }));

    showNotice(`Transaction ${txId} flagged for further compliance review.`);
  };

  // Handle User KYC Status Update
  const handleToggleKyc = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newStatus = u.kycStatus === 'Verified' ? 'Unverified' : 'Verified';
          showNotice(`Updated ${u.name}'s KYC Status to ${newStatus}`);
          return { ...u, kycStatus: newStatus };
        }
        return u;
      })
    );
  };

  // Handle Adjust User Cash Balance
  const handleSaveUserBalance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForEdit) return;

    setPortfolio((prev) => ({
      ...prev,
      totalBalance: prev.totalBalance + editBalanceAmount,
      availableCash: prev.availableCash + editBalanceAmount,
      transactions: [
        {
          id: 'TX-ADM-' + Math.floor(100000 + Math.random() * 900000),
          type: 'deposit',
          amount: editBalanceAmount,
          asset: 'USD Admin Credit',
          status: 'Completed',
          date: new Date().toISOString().replace('T', ' ').slice(0, 16),
          method: 'Admin Balance Adjustment',
          notes: 'Direct credit adjustment authorized by Platform Trustee'
        },
        ...prev.transactions
      ]
    }));

    onSendNotification({
      id: 'NOTIF-' + Math.floor(100000 + Math.random() * 900000),
      title: 'Admin Balance Credit Adjustment',
      message: `Your vault uninvested cash balance was credited with $${editBalanceAmount.toLocaleString()} USD by Platform Management.`,
      type: 'deposit',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: false,
      amount: editBalanceAmount
    });

    setSelectedUserForEdit(null);
    showNotice(`Successfully credited $${editBalanceAmount.toLocaleString()} to ${selectedUserForEdit.name}!`);
  };

  // Handle Dispatch Email Broadcast
  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) {
      alert('Please enter both broadcast title and email message.');
      return;
    }

    onSendNotification({
      id: 'NOTIF-ADM-' + Math.floor(100000 + Math.random() * 900000),
      title: broadcastTitle,
      message: broadcastMessage,
      type: 'system',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: false
    });

    setBroadcastTitle('');
    setBroadcastMessage('');
    showNotice('Broadcast Email notification dispatched to all active platform users!');
  };

  return (
    <div className="bg-[#0A0F1D] min-h-screen py-10 border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-['Plus_Jakarta_Sans',sans-serif]">
        
        {/* Action Notice Alert */}
        {actionNotice && (
          <div className="bg-amber-500/20 border border-amber-500/50 text-amber-300 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold animate-bounce">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>{actionNotice}</span>
            </div>
            <button onClick={() => setActionNotice(null)} className="text-amber-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Admin Header */}
        <div className="bg-gradient-to-r from-slate-900 via-[#0D1629] to-slate-900 p-6 sm:p-8 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-700 p-0.5 shadow-xl shadow-amber-500/20 shrink-0">
              <div className="w-full h-full bg-[#0A0F1D] rounded-[14px] flex items-center justify-center font-cinzel text-amber-400 text-2xl">
                <ShieldAlert className="w-8 h-8" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-cinzel text-slate-100">Institutional Governance Console</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                  Master Admin
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Real-time compliance management, deposit approval router, user account manager, and email dispatch center.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#070B14] px-4 py-2 rounded-xl border border-slate-800 text-right">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Platform Total AUM</p>
              <p className="text-lg font-mono font-bold text-gold-gradient">$4,852,140,850.00</p>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase font-bold text-slate-400">Total Registered Users</p>
              <p className="text-2xl font-mono font-bold text-slate-100 mt-1">{users.length} Accounts</p>
              <p className="text-[10px] text-emerald-400 mt-0.5">100% SEC/FINMA Verified</p>
            </div>
            <Users className="w-8 h-8 text-amber-400 opacity-80" />
          </div>

          <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase font-bold text-slate-400">Pending Requests</p>
              <p className="text-2xl font-mono font-bold text-amber-300 mt-1">{pendingTransactions.length} Pending</p>
              <p className="text-[10px] text-amber-400 mt-0.5">Requires Trustee Review</p>
            </div>
            <Clock className="w-8 h-8 text-amber-400 opacity-80" />
          </div>

          <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase font-bold text-slate-400">Active Tier Vaults</p>
              <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">{plans.length} Tiers</p>
              <p className="text-[10px] text-slate-400 mt-0.5">7.5% - 25.5% Monthly ROI</p>
            </div>
            <Zap className="w-8 h-8 text-emerald-400 opacity-80" />
          </div>

          <div className="bg-navy-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase font-bold text-slate-400">Email SMTP Status</p>
              <p className="text-2xl font-mono font-bold text-blue-400 mt-1">Operational</p>
              <p className="text-[10px] text-blue-300 mt-0.5">Encrypted SSL Dispatch</p>
            </div>
            <Mail className="w-8 h-8 text-blue-400 opacity-80" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: 'users', label: 'User Accounts Directory' },
            { id: 'requests', label: `Pending Approvals (${pendingTransactions.length})` },
            { id: 'plans', label: 'Vault Investment Tiers' },
            { id: 'broadcast', label: 'Email Broadcast Dispatcher' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: USER ACCOUNTS DIRECTORY */}
        {activeTab === 'users' && (
          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold font-cinzel text-slate-100">
                  Institutional Client Accounts Directory
                </h3>
                <p className="text-xs text-slate-400">
                  Manage user profiles, edit uninvested balances, and toggle KYC accreditation statuses.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search user name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-100"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs font-mono text-slate-300">
                <thead className="bg-[#070B14] text-slate-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Account & User</th>
                    <th className="p-3.5">Country & Tier</th>
                    <th className="p-3.5">KYC Status</th>
                    <th className="p-3.5">Member Since</th>
                    <th className="p-3.5 text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3.5">
                        <div className="font-sans">
                          <p className="font-bold text-slate-100">{u.name}</p>
                          <p className="text-[11px] font-mono text-slate-400">{u.email}</p>
                          <span className="text-[10px] text-amber-300 font-mono">Ref: {u.accountNumber}</span>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <p className="font-bold text-slate-200">{u.country}</p>
                        <p className="text-amber-300 text-[11px]">{u.tierLevel}</p>
                      </td>

                      <td className="p-3.5">
                        <button
                          onClick={() => handleToggleKyc(u.id)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-all ${
                            u.kycStatus === 'Verified'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20'
                          }`}
                        >
                          {u.kycStatus === 'Verified' ? '✓ Verified (Click to Revoke)' : '✕ Unverified (Click to Grant)'}
                        </button>
                      </td>

                      <td className="p-3.5 text-slate-400">{u.joinedDate}</td>

                      <td className="p-3.5 text-right font-sans">
                        <button
                          onClick={() => setSelectedUserForEdit(u)}
                          className="gold-btn-gradient px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center gap-1 shadow"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Credit Balance</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PENDING APPROVALS */}
        {activeTab === 'requests' && (
          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold font-cinzel text-slate-100">
              Pending Inbound Deposits & Outbound Disbursements
            </h3>

            {pendingTransactions.length === 0 ? (
              <div className="text-center py-12 text-slate-400 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <p className="font-bold text-slate-200">No pending transactions requiring review</p>
                <p className="text-xs text-slate-500">All inbound and outbound transfers are fully settled.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingTransactions.map((tx) => (
                  <div key={tx.id} className="p-5 rounded-xl bg-[#070B14] border border-amber-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-amber-300">{tx.id}</span>
                        <span className="uppercase text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {tx.type}
                        </span>
                      </div>
                      <p className="text-lg font-mono font-bold text-slate-100 mt-1">
                        ${tx.amount.toLocaleString()} USD ({tx.asset || 'Wire'})
                      </p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        Date: {tx.date} • Channel: {tx.method}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleApproveTx(tx.id)}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider shadow cursor-pointer flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Dispatch Email</span>
                      </button>

                      <button
                        onClick={() => handleRejectTx(tx.id)}
                        className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Flag Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: INVESTMENT PLANS MANAGEMENT */}
        {activeTab === 'plans' && (
          <div className="bg-navy-card p-6 rounded-2xl border border-slate-800 space-y-6">
            <h3 className="text-lg font-bold font-cinzel text-slate-100">
              Configure Vault ROI Parameters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {plans.map((p) => (
                <div key={p.id} className="p-5 rounded-xl bg-[#070B14] border border-slate-800 space-y-3">
                  <h4 className="font-bold font-cinzel text-amber-300">{p.name}</h4>
                  <div className="space-y-1 font-mono text-xs">
                    <p className="text-slate-400">Monthly ROI Target:</p>
                    <p className="text-2xl font-bold text-emerald-400">{p.monthlyRoi}%</p>
                  </div>
                  <div className="space-y-1 font-mono text-xs">
                    <p className="text-slate-400">Min Deposit: ${p.minDeposit.toLocaleString()}</p>
                    <p className="text-slate-400">Max Deposit: ${p.maxDeposit.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => {
                      const newRoi = prompt(`Enter new monthly ROI % for ${p.name}:`, p.monthlyRoi.toString());
                      if (newRoi && !isNaN(Number(newRoi))) {
                        setPlans((prev) =>
                          prev.map((pl) => (pl.id === p.id ? { ...pl, monthlyRoi: Number(newRoi) } : pl))
                        );
                        showNotice(`Updated ${p.name} ROI to ${newRoi}%`);
                      }
                    }}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-lg text-xs font-bold border border-slate-700 cursor-pointer"
                  >
                    Edit Tier Parameters
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: EMAIL BROADCAST DISPATCHER */}
        {activeTab === 'broadcast' && (
          <div className="bg-navy-card p-8 rounded-2xl border border-slate-800 max-w-2xl mx-auto space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
                <Send className="w-5 h-5 text-amber-400" />
                Dispatch Email Announcement
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Send verified encrypted notification emails directly to client inboxes and platform message logs.
              </p>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Announcement Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q3 Yield Distribution & Reserve Fund Audit Release"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Message Body</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Enter detailed institutional message..."
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-100"
                />
              </div>

              <button
                type="submit"
                className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Verified Email Broadcast</span>
              </button>
            </form>
          </div>
        )}

        {/* CREDIT BALANCE MODAL */}
        {selectedUserForEdit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-[#0D1629] border border-amber-500/40 w-full max-w-md rounded-2xl p-6 space-y-6 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold font-cinzel text-slate-100">
                  Credit Account Balance
                </h3>
                <button onClick={() => setSelectedUserForEdit(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleSaveUserBalance} className="space-y-4">
                <p className="text-xs text-slate-300 font-mono">
                  User: <strong className="text-amber-300">{selectedUserForEdit.name}</strong> ({selectedUserForEdit.email})
                </p>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Amount to Credit ($ USD)</label>
                  <input
                    type="number"
                    min={100}
                    value={editBalanceAmount}
                    onChange={(e) => setEditBalanceAmount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer"
                >
                  Confirm Credit & Notify User
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
