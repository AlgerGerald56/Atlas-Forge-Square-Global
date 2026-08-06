import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/mockData';
import { HelpCircle, ChevronDown, Search, MessageSquare } from 'lucide-react';
import { NavTab } from '../types';

interface FAQProps {
  onNavigateContact: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onNavigateContact }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ['All', 'General', 'Security & Custody', 'Investment Plans', 'Deposits & Yields'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="faq-section" className="bg-[#0A0F1D] py-20 border-b border-amber-500/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Clear Answers & Transparency
          </div>
          <h2 className="text-3xl sm:text-5xl font-cinzel font-bold text-silver-gold">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Everything you need to know about our institutional vaults, yield distribution, security compliance, and capital protection.
          </p>
        </div>

        {/* Search Bar & Categories */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions or keywords (e.g., withdrawals, security, yield)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'gold-btn-gradient shadow-md'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-navy-card rounded-xl border border-slate-800/80 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex justify-between items-center gap-4 hover:bg-slate-800/30 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-base text-slate-100">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/50 font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-slate-900/40 rounded-xl border border-slate-800 text-slate-400 text-sm">
              No matching questions found for "{searchQuery}".
            </div>
          )}
        </div>

        {/* Support Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 p-6 sm:p-8 rounded-2xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">Have a custom institutional query?</h3>
              <p className="text-xs text-slate-400">Our 24/7 Private Wealth Concierge is available for bespoke fund structuring.</p>
            </div>
          </div>
          <button
            onClick={onNavigateContact}
            className="gold-btn-gradient px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 shadow-md cursor-pointer"
          >
            Contact Wealth Concierge
          </button>
        </div>

      </div>
    </div>
  );
};
