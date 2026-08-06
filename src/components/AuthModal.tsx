import React, { useState } from 'react';
import { X, Lock, Mail, Shield, User, Key, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onLoginSuccess: (name: string, balance: number, role?: 'user' | 'admin') => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onLoginSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [step, setStep] = useState<'form' | '2fa'>('form');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('Switzerland');
  const [twoFaCode, setTwoFaCode] = useState('');

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('2fa');
  };

  const handle2FaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAdmin = email.toLowerCase().includes('admin');
    const finalName = fullName || (isAdmin ? 'Platform Administrator' : email.split('@')[0] || 'Alexander Vance');
    const role = isAdmin ? 'admin' : 'user';
    const balance = isAdmin ? 5000000.00 : 124850.75;
    
    onLoginSuccess(finalName, balance, role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1629] border border-amber-500/30 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="bg-[#070B14] p-6 border-b border-slate-800 text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 mx-auto shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-[#0A0F1D] rounded-[10px] flex items-center justify-center text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-xl font-bold font-cinzel text-silver-gold">
            ATLAS FORGE SQUARE
          </h3>
          <p className="text-xs text-slate-400">
            Encrypted Sovereign Client Authentication Gate
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        {step === 'form' && (
          <div className="grid grid-cols-2 p-2 bg-slate-900/60 border-b border-slate-800 text-xs font-bold">
            <button
              onClick={() => setMode('login')}
              className={`py-2 rounded-lg transition-colors cursor-pointer ${
                mode === 'login' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Secure Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`py-2 rounded-lg transition-colors cursor-pointer ${
                mode === 'register' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Register Account
            </button>
          </div>
        )}

        <div className="p-6 space-y-4">
          {step === 'form' ? (
            <form onSubmit={handleFormSubmit} className="space-y-3">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alexander Vance"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Tax Residence Jurisdiction</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-400 font-sans"
                    >
                      <option value="Switzerland">Switzerland (FINMA Jurisdiction)</option>
                      <option value="United States">United States (SEC Jurisdiction)</option>
                      <option value="United Kingdom">United Kingdom (FCA Jurisdiction)</option>
                      <option value="Singapore">Singapore (MAS Jurisdiction)</option>
                      <option value="United Arab Emirates">United Arab Emirates (VARA Jurisdiction)</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Institutional Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="vance@atlasforgesquare.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Security Key / Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{mode === 'login' ? 'Proceed to 2FA Authentication' : 'Create Encrypted Vault Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-[11px] text-slate-500 text-center font-mono pt-1">
                Tip: Enter <span className="text-amber-400 font-bold">admin@atlasforgesquare.com</span> to access Admin Console.
              </div>
            </form>
          ) : (
            /* 2FA Verification Step */
            <form onSubmit={handle2FaSubmit} className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/40">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-100 font-cinzel">Multi-Factor Authentication (2FA)</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Enter the 6-digit security verification token dispatched to your authenticator app or email.
                </p>
              </div>

              <input
                type="text"
                maxLength={6}
                required
                placeholder="6 8 2 1 0 4"
                value={twoFaCode}
                onChange={(e) => setTwoFaCode(e.target.value)}
                className="w-full text-center text-xl font-mono tracking-[0.5em] bg-slate-900 border border-amber-500/40 rounded-xl py-3 text-amber-300 focus:outline-none"
              />

              <button
                type="submit"
                className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify Token & Unlock Terminal</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
