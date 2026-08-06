import React, { useState } from 'react';
import { EmailNotification } from '../types';
import { X, Mail, Bell, CheckCircle2, ShieldCheck, ArrowDownLeft, ArrowUpRight, Sparkles, Filter, Trash2, Check } from 'lucide-react';

interface EmailNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: EmailNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
}

export const EmailNotificationModal: React.FC<EmailNotificationModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearNotifications,
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [activeNotification, setActiveNotification] = useState<EmailNotification | null>(null);

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filterType === 'all') return true;
    if (filterType === 'unread') return !n.read;
    return n.type === filterType;
  });

  const getIconForType = (type: EmailNotification['type']) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-emerald-400" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-4 h-4 text-rose-400" />;
      case 'payout':
        return <Sparkles className="w-4 h-4 text-amber-300" />;
      case 'security':
        return <ShieldCheck className="w-4 h-4 text-blue-400" />;
      default:
        return <Mail className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1629] border border-amber-500/30 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-[#070B14] p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 relative">
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold font-cinzel text-slate-100 flex items-center gap-2">
                <span>Email Notifications Center</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Verified SMTP
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Official transaction alerts and account dispatch log
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                Mark All Read
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills Bar */}
        <div className="px-6 py-3 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5">
            {[
              { id: 'all', label: 'All Messages' },
              { id: 'unread', label: `Unread (${unreadCount})` },
              { id: 'deposit', label: 'Deposits' },
              { id: 'withdrawal', label: 'Withdrawals' },
              { id: 'payout', label: 'Yield Payouts' },
              { id: 'system', label: 'Announcements' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  filterType === tab.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {notifications.length > 0 && (
            <button
              onClick={onClearNotifications}
              title="Clear all notifications"
              className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Notification List Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Mail className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm font-bold text-slate-300">No notifications in inbox</p>
              <p className="text-xs text-slate-500">
                Incoming transaction confirmations and email alerts will appear here.
              </p>
            </div>
          ) : (
            filteredNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  onMarkAsRead(n.id);
                  setActiveNotification(n);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 relative ${
                  !n.read
                    ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500/60 shadow-md'
                    : 'bg-[#070B14] border-slate-800 hover:border-slate-700'
                }`}
              >
                {!n.read && (
                  <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                      {getIconForType(n.type)}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${!n.read ? 'text-amber-300' : 'text-slate-200'}`}>
                        {n.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">{n.date}</p>
                    </div>
                  </div>

                  {n.amount && (
                    <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      +${n.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {n.message}
                </p>

                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 font-mono">
                  <span>Ref: {n.id}</span>
                  <span className="text-amber-400 hover:underline">Click to view full email preview →</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Full Email Notification Preview Modal */}
      {activeNotification && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#070B14] border border-amber-500/40 w-full max-w-lg rounded-2xl p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setActiveNotification(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              ✕
            </button>

            {/* Email Header */}
            <div className="border-b border-slate-800 pb-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-amber-400 font-mono font-bold">
                <Mail className="w-4 h-4" />
                <span>FROM: dispatch@atlasforgesquare.com</span>
              </div>
              <h3 className="text-lg font-bold font-cinzel text-slate-100">
                {activeNotification.title}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Sent: {activeNotification.date} • ID: {activeNotification.id}
              </p>
            </div>

            {/* Email Body */}
            <div className="bg-[#0A0F1D] p-5 rounded-xl border border-slate-800 space-y-4 text-xs text-slate-200 leading-relaxed font-sans">
              <p className="font-bold text-amber-300">Dear Valued Investor,</p>
              <p>{activeNotification.message}</p>

              {activeNotification.amount && (
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs flex justify-between items-center">
                  <span className="text-slate-400">Transaction Value:</span>
                  <span className="font-bold text-emerald-400">${activeNotification.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD</span>
                </div>
              )}

              <p className="text-slate-400 text-[11px] pt-2 border-t border-slate-800">
                This is an automated institutional notification generated by the Atlas Forge Square Encrypted Notification Engine.
              </p>
            </div>

            <button
              onClick={() => setActiveNotification(null)}
              className="w-full gold-btn-gradient py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
