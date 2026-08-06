import React, { useState } from 'react';
import { GLOBAL_OFFICES } from '../data/mockData';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, Globe } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Zurich');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [ticketRef, setTicketRef] = useState<string>('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    capitalRange: '$50,000 - $250,000',
    message: ''
  });

  const activeOffice = GLOBAL_OFFICES.find((o) => o.city === selectedCity) || GLOBAL_OFFICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomTicket = 'TKT-' + Math.floor(100000 + Math.random() * 900000);
    setTicketRef(randomTicket);
    setSubmitted(true);
  };

  return (
    <div id="contact-section" className="bg-[#0D1629] py-20 border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            24/7 Private Wealth Concierge
          </div>
          <h2 className="text-3xl sm:text-5xl font-cinzel font-bold text-silver-gold">
            Connect with Our Managing Partners
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Request an institutional advisory consultation or connect directly with our regional desk leads.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Office Hub Selector & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
              <h3 className="text-xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-400" />
                Regional Desk Selector
              </h3>

              {/* Office Buttons */}
              <div className="grid grid-cols-2 gap-2">
                {GLOBAL_OFFICES.map((office) => (
                  <button
                    key={office.city}
                    onClick={() => setSelectedCity(office.city)}
                    className={`p-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-left ${
                      selectedCity === office.city
                        ? 'gold-btn-gradient shadow-md font-black'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    <p>{office.city}</p>
                    <p className="text-[10px] font-normal opacity-80">{office.country}</p>
                  </button>
                ))}
              </div>

              {/* Selected Office Details */}
              <div className="p-5 rounded-xl bg-[#070B14] border border-amber-500/20 space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-200">Address</p>
                    <p className="text-slate-400 mt-0.5">{activeOffice.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-200">Direct Phone</p>
                    <p className="text-amber-300 font-mono mt-0.5">{activeOffice.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-200">Email Desk</p>
                    <p className="text-amber-300 font-mono mt-0.5">{activeOffice.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-800">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-emerald-400">Desk Hours</p>
                    <p className="text-slate-400 mt-0.5">24/7 Priority Concierge Response</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-navy-card p-6 sm:p-8 rounded-2xl border border-slate-800">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-cinzel text-slate-100">
                    Consultation Request Transmitted
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Your inquiry has been assigned to a Senior Managing Director at our {selectedCity} desk. Reference ID: <strong className="text-amber-300 font-mono">{ticketRef}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ fullName: '', email: '', phone: '', capitalRange: '$50,000 - $250,000', message: '' });
                    }}
                    className="gold-btn-gradient px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer mt-4"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold font-cinzel text-slate-100 mb-6">
                    Request Private Institutional Consultation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Full Legal Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lord Sterling Vance"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Institutional / Personal Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="vance@sterlingwealth.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Phone Number (With Country Code)
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+41 79 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Target Capital Allocation
                      </label>
                      <select
                        value={formData.capitalRange}
                        onChange={(e) => setFormData({ ...formData, capitalRange: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      >
                        <option value="$1,000 - $10,000">$1,000 - $10,000 (Starter)</option>
                        <option value="$10,000 - $50,000">$10,000 - $50,000 (Growth)</option>
                        <option value="$50,000 - $250,000">$50,000 - $250,000 (Private Wealth)</option>
                        <option value="$250,000+">$250,000+ (Sovereign Syndicate)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Investment Strategy or Questions
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Specify your portfolio objectives, hedging preferences, or custody requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full gold-btn-gradient py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Institutional Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
