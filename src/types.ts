export type NavTab = 'home' | 'markets' | 'plans' | 'about' | 'faq' | 'contact' | 'dashboard' | 'admin';

export interface MarketAsset {
  symbol: string;
  name: string;
  category: 'crypto' | 'stock' | 'commodity' | 'forex';
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  tradingViewSymbol: string;
  sparkline: number[];
  description: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  badge: string;
  minDeposit: number;
  maxDeposit: number;
  monthlyRoi: number; // e.g. 8.5%
  durationDays: number;
  principalReturn: boolean;
  capitalProtected: boolean;
  features: string[];
  recommendedFor: string;
  accentColor: string;
}

export interface UserPortfolio {
  totalBalance: number;
  investedBalance: number;
  availableCash: number;
  totalEarnings: number;
  dailyProfit: number;
  kycStatus: 'Verified' | 'Pending' | 'Unverified';
  tierLevel: string;
  activeInvestments: ActiveInvestment[];
  transactions: Transaction[];
  holdings: AssetHolding[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  country: string;
  tierLevel: string;
  kycStatus: 'Verified' | 'Pending' | 'Unverified';
  joinedDate: string;
  twoFactorEnabled: boolean;
  accountNumber: string;
}

export interface ActiveInvestment {
  id: string;
  planId: string;
  planName: string;
  amount: number;
  startDate: string;
  endDate: string;
  currentYield: number;
  projectedReturn: number;
  autoCompound: boolean;
  status: 'active' | 'completed' | 'pending';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'payout' | 'buy' | 'sell';
  amount: number;
  asset?: string;
  status: 'Completed' | 'Processing' | 'Pending';
  date: string;
  txHash?: string;
  method?: string;
  fee?: number;
  notes?: string;
  userEmail?: string;
}

export interface AssetHolding {
  symbol: string;
  name: string;
  amount: number;
  avgBuyPrice: number;
  currentPrice: number;
  value: number;
  allocationPercent: number;
  type: 'crypto' | 'stock' | 'commodity';
}

export interface AssetClassSummary {
  category: 'Crypto' | 'Stocks' | 'Commodities' | 'Cash Reserves';
  value: number;
  percent: number;
  color: string;
  count: number;
}

export interface EmailNotification {
  id: string;
  title: string;
  message: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'security' | 'system' | 'payout';
  date: string;
  read: boolean;
  amount?: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Security & Custody' | 'Investment Plans' | 'Deposits & Yields';
}

export interface OfficeLocation {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  isHeadquarters?: boolean;
}

