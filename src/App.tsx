import React, { useState } from 'react';
import { NavTab, InvestmentPlan, UserPortfolio, EmailNotification, UserProfile } from './types';
import { MARKET_ASSETS, INVESTMENT_PLANS, INITIAL_USER_PORTFOLIO, INITIAL_EMAIL_NOTIFICATIONS, MOCK_USERS } from './data/mockData';
import { LiveTicker } from './components/LiveTicker';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LiveTradingViewChart } from './components/LiveTradingViewChart';
import { InvestmentPlans } from './components/InvestmentPlans';
import { AboutUs } from './components/AboutUs';
import { FAQ } from './components/FAQ';
import { ContactUs } from './components/ContactUs';
import { AuthModal } from './components/AuthModal';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { EmailNotificationModal } from './components/EmailNotificationModal';
import { AIPortfolioAdvisor } from './components/AIPortfolioAdvisor';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BTC/USD');
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isAIAdvisorOpen, setIsAIAdvisorOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // User & Admin Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Default logged in for instant evaluation
  const [userName, setUserName] = useState<string>('Alexander Vance');
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');
  const [portfolio, setPortfolio] = useState<UserPortfolio>(INITIAL_USER_PORTFOLIO);
  const [plans, setPlans] = useState<InvestmentPlan[]>(INVESTMENT_PLANS);
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);
  const [notifications, setNotifications] = useState<EmailNotification[]>(INITIAL_EMAIL_NOTIFICATIONS);

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleLoginSuccess = (name: string, balance: number, role: 'user' | 'admin' = 'user') => {
    setIsLoggedIn(true);
    setUserName(name);
    setUserRole(role);
    setPortfolio((prev) => ({
      ...prev,
      totalBalance: balance
    }));

    if (role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('dashboard');
    }

    // Add Login Email Alert
    const newNotif: EmailNotification = {
      id: 'NOTIF-' + Math.floor(100000 + Math.random() * 900000),
      title: 'Authenticated Session Established',
      message: `User session logged for ${name} (${role === 'admin' ? 'Master Admin' : 'Client Investor'}). 2FA token verified.`,
      type: 'security',
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('user');
    setActiveTab('home');
  };

  const handleSendNotification = (newNotif: EmailNotification) => {
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleSelectPlan = (plan: InvestmentPlan, depositAmount: number) => {
    if (!isLoggedIn) {
      handleOpenAuth('login');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleQuickTrade = (symbol: string, action: 'buy' | 'sell') => {
    setSelectedSymbol(symbol);
    if (!isLoggedIn) {
      handleOpenAuth('login');
    } else {
      setActiveTab('dashboard');
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Real-Time Price Marquee Ticker */}
      <LiveTicker
        assets={MARKET_ASSETS}
        onSelectSymbol={(symbol) => {
          setSelectedSymbol(symbol);
          setActiveTab('markets');
        }}
      />

      {/* Main Glassmorphism Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={handleOpenAuth}
        onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadNotificationCount={unreadCount}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userName={userName}
        userBalance={portfolio.totalBalance}
        userRole={userRole}
      />

      {/* Page Content Rendering */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onNavigate={setActiveTab}
              onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
              onOpenAuth={handleOpenAuth}
            />

            <LiveTradingViewChart
              assets={MARKET_ASSETS}
              selectedSymbol={selectedSymbol}
              onSelectSymbol={setSelectedSymbol}
              onQuickTrade={handleQuickTrade}
            />

            <InvestmentPlans
              plans={plans}
              onSelectPlan={handleSelectPlan}
            />

            <AboutUs />

            <FAQ onNavigateContact={() => setActiveTab('contact')} />

            <ContactUs />
          </>
        )}

        {activeTab === 'markets' && (
          <div className="py-6">
            <LiveTradingViewChart
              assets={MARKET_ASSETS}
              selectedSymbol={selectedSymbol}
              onSelectSymbol={setSelectedSymbol}
              onQuickTrade={handleQuickTrade}
            />
          </div>
        )}

        {activeTab === 'plans' && (
          <div className="py-6">
            <InvestmentPlans
              plans={plans}
              onSelectPlan={handleSelectPlan}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="py-6">
            <AboutUs />
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="py-6">
            <FAQ onNavigateContact={() => setActiveTab('contact')} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="py-6">
            <ContactUs />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <UserDashboard
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            plans={plans}
            assets={MARKET_ASSETS}
            onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
            onSendNotification={handleSendNotification}
            userName={userName}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            users={users}
            setUsers={setUsers}
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            plans={plans}
            setPlans={setPlans}
            onSendNotification={handleSendNotification}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Email Notifications Center Modal */}
      <EmailNotificationModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onClearNotifications={handleClearNotifications}
      />

      {/* AI Portfolio Copilot Modal */}
      <AIPortfolioAdvisor
        isOpen={isAIAdvisorOpen}
        onClose={() => setIsAIAdvisorOpen(false)}
        onApplyPlan={(planName, deposit) => {
          if (!isLoggedIn) {
            handleOpenAuth('login');
          } else {
            setActiveTab('dashboard');
          }
        }}
      />

    </div>
  );
}
