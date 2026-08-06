import { MarketAsset, InvestmentPlan, FAQItem, OfficeLocation, UserPortfolio, EmailNotification, UserProfile } from '../types';

export const MARKET_ASSETS: MarketAsset[] = [
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin',
    category: 'crypto',
    price: 94850.20,
    change24h: 3.42,
    high24h: 96100.00,
    low24h: 91400.00,
    volume24h: '$38.4B',
    tradingViewSymbol: 'BINANCE:BTCUSDT',
    sparkline: [89000, 90200, 91500, 90800, 93200, 94100, 94850],
    description: 'The world\'s premier decentralized digital reserve asset with sovereign-grade scarcity.'
  },
  {
    symbol: 'ETH/USD',
    name: 'Ethereum',
    category: 'crypto',
    price: 3520.80,
    change24h: 4.15,
    high24h: 3580.00,
    low24h: 3390.00,
    volume24h: '$19.2B',
    tradingViewSymbol: 'BINANCE:ETHUSDT',
    sparkline: [3300, 3350, 3410, 3380, 3490, 3510, 3520],
    description: 'Leading smart contract settlement layer powering decentralized finance and tokenized real-world assets.'
  },
  {
    symbol: 'SOL/USD',
    name: 'Solana',
    category: 'crypto',
    price: 212.45,
    change24h: -1.20,
    high24h: 218.90,
    low24h: 206.10,
    volume24h: '$7.8B',
    tradingViewSymbol: 'BINANCE:SOLUSDT',
    sparkline: [205, 210, 215, 218, 209, 211, 212],
    description: 'High-throughput enterprise blockchain engineered for institutional high-frequency execution.'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    category: 'stock',
    price: 138.75,
    change24h: 2.85,
    high24h: 141.20,
    low24h: 135.00,
    volume24h: '$28.1B',
    tradingViewSymbol: 'NASDAQ:NVDA',
    sparkline: [130, 132, 134, 136, 135, 137, 138.75],
    description: 'Global computing pioneer leading AI microarchitecture, datacenters, and accelerated intelligence.'
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    category: 'stock',
    price: 232.10,
    change24h: 0.95,
    high24h: 234.50,
    low24h: 229.80,
    volume24h: '$11.5B',
    tradingViewSymbol: 'NASDAQ:AAPL',
    sparkline: [225, 227, 228, 230, 231, 230.5, 232.10],
    description: 'Global consumer technology titan with ecosystem monetization and premium hardware dominance.'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    category: 'stock',
    price: 248.90,
    change24h: -2.35,
    high24h: 257.00,
    low24h: 244.50,
    volume24h: '$14.3B',
    tradingViewSymbol: 'NASDAQ:TSLA',
    sparkline: [255, 258, 252, 249, 251, 246, 248.90],
    description: 'Autonomous robotics, energy storage infrastructure, and electric mobility innovator.'
  },
  {
    symbol: 'SPY',
    name: 'S&P 500 ETF Trust',
    category: 'stock',
    price: 586.30,
    change24h: 0.68,
    high24h: 588.10,
    low24h: 583.20,
    volume24h: '$42.0B',
    tradingViewSymbol: 'AMEX:SPY',
    sparkline: [578, 580, 582, 581, 584, 585, 586.30],
    description: 'Benchmark ETF tracking the top 500 market-capitalized U.S. public corporations.'
  },
  {
    symbol: 'XAU/USD',
    name: 'Gold Spot',
    category: 'commodity',
    price: 2742.50,
    change24h: 1.12,
    high24h: 2755.00,
    low24h: 2720.00,
    volume24h: '$22.8B',
    tradingViewSymbol: 'TVC:GOLD',
    sparkline: [2690, 2710, 2705, 2725, 2735, 2738, 2742.50],
    description: 'Physical bullion reserve backing sovereign wealth protection against fiat devaluation.'
  }
];

export const INVESTMENT_PLANS: InvestmentPlan[] = [
  {
    id: 'starter-forge',
    name: 'Starter Forge Tier',
    badge: 'Popular Entry',
    minDeposit: 500,
    maxDeposit: 9999,
    monthlyRoi: 7.5,
    durationDays: 30,
    principalReturn: true,
    capitalProtected: true,
    features: [
      'Automated Crypto & Blue-chip ETF Allocation',
      '7.5% Target Monthly Yield Payout',
      'Daily Compound Profit Accreditation',
      '24/7 Dedicated Account Manager',
      'Instant Withdrawal Processing (Under 1 hr)'
    ],
    recommendedFor: 'Individual investors testing strategic algorithmic yield models.',
    accentColor: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'global-growth',
    name: 'Global Growth Vault',
    badge: 'High Yield',
    minDeposit: 10000,
    maxDeposit: 49999,
    monthlyRoi: 12.8,
    durationDays: 60,
    principalReturn: true,
    capitalProtected: true,
    features: [
      'Multi-Asset Hedged Options & Arbitrage Spread',
      '12.8% Target Monthly Yield Payout',
      'Bi-weekly Portfolio Rebalancing',
      'Direct Trading Terminal API Access',
      'Zero Liquidation Penalty Protection'
    ],
    recommendedFor: 'Growth-focused portfolios seeking double-digit compounding returns.',
    accentColor: 'from-yellow-400 to-amber-600'
  },
  {
    id: 'private-wealth',
    name: 'Private Wealth Circle',
    badge: 'Institutional Grade',
    minDeposit: 50000,
    maxDeposit: 249999,
    monthlyRoi: 18.2,
    durationDays: 90,
    principalReturn: true,
    capitalProtected: true,
    features: [
      'Custom AI Quantitative Trading Algorithms',
      '18.2% Target Monthly Yield Payout',
      '100% Insured Cold-Storage Custody (Lloyd\'s)',
      'VIP Concierge & Quarterly Wealth Consult',
      'Structured Private Equity & Pre-IPO Allocations'
    ],
    recommendedFor: 'High-Net-Worth Individuals (HNWIs) demanding premium yield & security.',
    accentColor: 'from-amber-300 via-yellow-500 to-amber-700'
  },
  {
    id: 'sovereign-apex',
    name: 'Sovereign Apex Syndicate',
    badge: 'Ultra High Yield',
    minDeposit: 250000,
    maxDeposit: 5000000,
    monthlyRoi: 25.5,
    durationDays: 180,
    principalReturn: true,
    capitalProtected: true,
    features: [
      'Bespoke Sovereign Hedging & Algorithmic Market Making',
      '25.5% Target Monthly Yield Payout',
      'Direct Cold-Wallet Custody with Escrow Trustee',
      'Tax-Optimized Offshore Trust Structuring',
      'Priority Governance & Direct Fund Partner Access'
    ],
    recommendedFor: 'Institutional funds, family offices, and accredited wealth managers.',
    accentColor: 'from-yellow-200 via-amber-400 to-yellow-700'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is Atlas Forge Square and how is my capital deployed?',
    answer: 'Atlas Forge Square is an institutional-grade global investment platform that fuses AI quantitative algorithmic trading, cross-exchange crypto arbitrage, real-world asset (RWA) tokenization, and blue-chip equities management. Funds are deployed into delta-neutral hedged strategies to generate steady daily returns regardless of market volatility.',
    category: 'General'
  },
  {
    question: 'How are client assets secured and regulated?',
    answer: 'All client digital assets are secured in 100% offline, multi-signature cold storage vaults underwritten by premier institutional custodians with up to $250M in Lloyd\'s of London insurance coverage. We comply strictly with global AML/KYC protocols and operate under multi-jurisdictional regulatory frameworks in Switzerland, Singapore, and the US.',
    category: 'Security & Custody'
  },
  {
    question: 'When can I withdraw my profits and principal deposit?',
    answer: 'Yield profit distributions are credited to your account balance every 24 hours and can be withdrawn instantly anytime without fees. Principal capital is fully unlocked at the maturity of your selected investment tier or can be rolled over automatically for continuous compounding.',
    category: 'Deposits & Yields'
  },
  {
    question: 'Which deposit payment methods are supported on Atlas Forge Square?',
    answer: 'We support major cryptocurrency assets including Bitcoin (BTC), Ethereum (ETH), USDT (ERC20/TRC20), USDC, and Solana (SOL), as well as direct institutional USD/EUR wire transfers (SEPA & SWIFT). All deposits are converted instantly to your preferred vault currency with zero slippage.',
    category: 'Deposits & Yields'
  },
  {
    question: 'Is there a capital protection guarantee on investment tiers?',
    answer: 'Yes. All investment tiers feature 100% Principal Capital Guarantee through our Reserve Capital Fund (RCF). A portion of platform revenue is systematically allocated to the RCF vault to backstop any temporary drawdown in market conditions.',
    category: 'Investment Plans'
  },
  {
    question: 'How does the Atlas AI Portfolio Copilot work?',
    answer: 'Our proprietary AI Copilot analyzes global macroeconomic trends, order book depth, sentiment data, and volatility indices in real-time. It provides tailored asset allocation advice and risk adjustments tailored specifically to your financial objectives.',
    category: 'General'
  }
];

export const GLOBAL_OFFICES: OfficeLocation[] = [
  {
    city: 'Zurich',
    country: 'Switzerland',
    address: 'Gotthardstrasse 26, 8002 Zürich',
    phone: '+41 44 215 8800',
    email: 'zurich@atlasforgesquare.com',
    isHeadquarters: true
  },
  {
    city: 'New York',
    country: 'United States',
    address: '1 Broad Street, Suite 4200, NY 10004',
    phone: '+1 (212) 890-4500',
    email: 'ny@atlasforgesquare.com'
  },
  {
    city: 'London',
    country: 'United Kingdom',
    address: '25 Bank Street, Canary Wharf, London E14 5JP',
    phone: '+44 20 7980 1200',
    email: 'london@atlasforgesquare.com'
  },
  {
    city: 'Singapore',
    country: 'Singapore',
    address: '10 Marina Boulevard, Marina Bay Financial Centre, Singapore 018983',
    phone: '+65 6812 3000',
    email: 'singapore@atlasforgesquare.com'
  }
];

export const INITIAL_USER_PORTFOLIO: UserPortfolio = {
  totalBalance: 124850.75,
  investedBalance: 95000.00,
  availableCash: 29850.75,
  totalEarnings: 21420.30,
  dailyProfit: 685.40,
  kycStatus: 'Verified',
  tierLevel: 'Private Wealth Circle',
  activeInvestments: [
    {
      id: 'inv-101',
      planId: 'private-wealth',
      planName: 'Private Wealth Circle',
      amount: 55000,
      startDate: '2026-06-15',
      endDate: '2026-09-13',
      currentYield: 12840.00,
      projectedReturn: 29970.00,
      autoCompound: true,
      status: 'active'
    },
    {
      id: 'inv-102',
      planId: 'global-growth',
      planName: 'Global Growth Vault',
      amount: 40000,
      startDate: '2026-07-01',
      endDate: '2026-08-30',
      currentYield: 6180.30,
      projectedReturn: 10240.00,
      autoCompound: false,
      status: 'active'
    }
  ],
  holdings: [
    {
      symbol: 'BTC',
      name: 'Bitcoin Vault',
      amount: 0.85,
      avgBuyPrice: 88200.00,
      currentPrice: 94850.20,
      value: 80622.67,
      allocationPercent: 64.5,
      type: 'crypto'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum Staking',
      amount: 6.20,
      avgBuyPrice: 3200.00,
      currentPrice: 3520.80,
      value: 21828.96,
      allocationPercent: 17.5,
      type: 'crypto'
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Equity',
      amount: 80,
      avgBuyPrice: 122.50,
      currentPrice: 138.75,
      value: 11100.00,
      allocationPercent: 8.9,
      type: 'stock'
    },
    {
      symbol: 'XAU',
      name: 'Physical Gold Bullion',
      amount: 4.1,
      avgBuyPrice: 2610.00,
      currentPrice: 2742.50,
      value: 11299.12,
      allocationPercent: 9.1,
      type: 'commodity'
    }
  ],
  transactions: [
    {
      id: 'TX-984320',
      type: 'buy',
      amount: 15000.00,
      asset: '0.1581 BTC/USD',
      status: 'Completed',
      date: '2026-08-06 14:15',
      txHash: '0x92f1...77a4',
      method: 'Instant Market Order',
      fee: 15.00,
      notes: 'Executed via Algorithmic Smart Router at $94,850.20'
    },
    {
      id: 'TX-984285',
      type: 'deposit',
      amount: 50000.00,
      asset: 'USD Wire Transfer',
      status: 'Completed',
      date: '2026-08-05 10:30',
      txHash: '0x4d88...e912',
      method: 'CHIPS / SWIFT Wire',
      fee: 0.00,
      notes: 'Credited directly from Credit Suisse Zurich'
    },
    {
      id: 'TX-984210',
      type: 'payout',
      amount: 685.40,
      asset: 'USD Daily Yield',
      status: 'Completed',
      date: '2026-08-04 06:12',
      txHash: '0x8f2a...39e1',
      method: 'Private Wealth Vault Yield',
      fee: 0.00,
      notes: 'Automated 24h Yield Distribution'
    },
    {
      id: 'TX-984188',
      type: 'payout',
      amount: 678.10,
      asset: 'USD Daily Yield',
      status: 'Completed',
      date: '2026-08-03 06:10',
      txHash: '0x3c1b...772f',
      method: 'Private Wealth Vault Yield',
      fee: 0.00,
      notes: 'Automated 24h Yield Distribution'
    },
    {
      id: 'TX-983990',
      type: 'sell',
      amount: 8500.00,
      asset: '2.41 ETH/USD',
      status: 'Completed',
      date: '2026-08-01 16:40',
      txHash: '0x6b10...94e2',
      method: 'Limit Execution Order',
      fee: 8.50,
      notes: 'Profit take execution at $3,520.80 target'
    },
    {
      id: 'TX-975001',
      type: 'deposit',
      amount: 25000.00,
      asset: 'USDT (TRC20)',
      status: 'Completed',
      date: '2026-07-28 14:22',
      txHash: '0x19a8...bb40',
      method: 'Crypto Vault Deposit',
      fee: 0.00,
      notes: 'TRON TRC20 Fast Deposit Credited'
    },
    {
      id: 'TX-968112',
      type: 'withdrawal',
      amount: 12500.00,
      asset: 'USDT (ERC20)',
      status: 'Completed',
      date: '2026-07-15 11:05',
      txHash: '0x31a2...f88c',
      method: 'Institutional Cold Wallet Payout',
      fee: 12.50,
      notes: 'Processed with multi-sig approval'
    },
    {
      id: 'TX-961204',
      type: 'investment',
      amount: 40000.00,
      asset: 'Global Growth Vault',
      status: 'Completed',
      date: '2026-07-01 09:00',
      method: 'Vault Contract Allocation',
      fee: 0.00,
      notes: '60-Day Lockup at 12.8% Target ROI'
    },
    {
      id: 'TX-940022',
      type: 'withdrawal',
      amount: 5000.00,
      asset: 'USDC',
      status: 'Completed',
      date: '2026-06-25 18:45',
      txHash: '0x7e29...a210',
      method: 'Instant Vault Withdrawal',
      fee: 0.00,
      notes: 'Zero-fee instant stablecoin clearance'
    },
    {
      id: 'TX-931005',
      type: 'buy',
      amount: 10000.00,
      asset: '72.07 NVDA',
      status: 'Completed',
      date: '2026-06-18 09:30',
      txHash: '0x5c44...112a',
      method: 'Equity Market Order',
      fee: 5.00,
      notes: 'Fractional blue-chip AI stock position'
    }
  ]
};

export const INITIAL_EMAIL_NOTIFICATIONS: EmailNotification[] = [
  {
    id: 'NOTIF-101',
    title: 'Vault Deposit Confirmed',
    message: 'Your wire deposit of $50,000.00 USD has been received and credited to your uninvested vault balance.',
    type: 'deposit',
    date: '2026-08-05 10:32',
    read: false,
    amount: 50000.00
  },
  {
    id: 'NOTIF-102',
    title: 'Daily Yield Accredited',
    message: 'Daily profit yield of $685.40 USD from Private Wealth Circle vault was automatically disbursed to your total balance.',
    type: 'payout',
    date: '2026-08-04 06:12',
    read: false,
    amount: 685.40
  },
  {
    id: 'NOTIF-103',
    title: 'Security Login Alert',
    message: 'Authenticated session established from Zurich, Switzerland (IP: 185.220.101.4). Hardware 2FA token verified.',
    type: 'security',
    date: '2026-08-03 14:10',
    read: true
  },
  {
    id: 'NOTIF-104',
    title: 'Vault Contract Rebalanced',
    message: 'Global Growth Vault automated rebalancing executed across blue-chip AI equities and top liquid crypto assets.',
    type: 'investment',
    date: '2026-08-01 09:15',
    read: true
  }
];

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'USR-88402',
    name: 'Alexander Vance',
    email: 'vance@atlasforgesquare.com',
    role: 'user',
    country: 'Switzerland',
    tierLevel: 'Private Wealth Circle',
    kycStatus: 'Verified',
    joinedDate: '2025-11-12',
    twoFactorEnabled: true,
    accountNumber: 'AF-98402-CH'
  },
  {
    id: 'USR-90001',
    name: 'Sovereign Wealth Director',
    email: 'director@sovereign.ch',
    role: 'user',
    country: 'United Arab Emirates',
    tierLevel: 'Sovereign Apex Syndicate',
    kycStatus: 'Verified',
    joinedDate: '2024-03-20',
    twoFactorEnabled: true,
    accountNumber: 'AF-99001-UAE'
  },
  {
    id: 'ADM-00001',
    name: 'Platform Administrator',
    email: 'admin@atlasforgesquare.com',
    role: 'admin',
    country: 'Switzerland',
    tierLevel: 'Master Trustee',
    kycStatus: 'Verified',
    joinedDate: '2024-01-01',
    twoFactorEnabled: true,
    accountNumber: 'AF-00001-ADMIN'
  }
];

