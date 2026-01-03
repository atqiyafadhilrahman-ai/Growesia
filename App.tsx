
import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { UserRole, Transaction } from './types';
import LandingPage from './components/LandingPage';
import AboutUs from './components/AboutUs';
import PrivacyPolicy from './components/PrivacyPolicy';
import HelpPage from './components/HelpPage';
import DashboardLayout from './components/DashboardLayout';
import MSMEDashboard from './components/MSMEDashboard';
import ConsultantDashboard from './app/dashboard/consultant/page'; 

const App: React.FC = () => {
  const { 
    currentUser, 
    view, 
    setView, 
    activeTab, 
    setActiveTab, 
    logout, 
    lang, 
    setLang, 
    theme, 
    toggleTheme 
  } = useStore();

  // Mock Transactions logic moved to separate state if needed, 
  // but keeping basic local state for transient data is fine.
  const [transactions, setTransactions] = React.useState<Transaction[]>([
    { id: 'tx-1', date: new Date().toISOString(), amount: 45000, customer: 'Ani Wijaya', product: 'Paket Seblak 2', status: 'Berhasil' },
    { id: 'tx-2', date: new Date().toISOString(), amount: 18000, customer: 'Bambang', product: 'Seblak Tulang', status: 'Tertunda' },
    { id: 'tx-3', date: new Date().toISOString(), amount: 5000, customer: 'Citra', product: 'Minuman Jeruk', status: 'Berhasil' },
  ]);

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev].slice(0, 10));
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [theme]);

  const sharedProps = {
    lang,
    setLang,
    theme,
    setTheme: toggleTheme
  };

  if (!currentUser) {
    if (view === 'about') return <AboutUs onBack={() => setView('landing')} />;
    if (view === 'privacy') return <PrivacyPolicy onBack={() => setView('landing')} />;
    if (view === 'help') return <HelpPage onBack={() => setView('landing')} />;
    
    return <LandingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <DashboardLayout 
        user={currentUser} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onLogout={logout}
        {...sharedProps}
      >
        {currentUser.role === UserRole.MSME ? (
          <MSMEDashboard 
            activeTab={activeTab} 
            lang={lang} 
            transactions={transactions} 
            onSimulateTransaction={addTransaction}
          />
        ) : (
          <ConsultantDashboard activeTab={activeTab} />
        )}
      </DashboardLayout>
    </div>
  );
};

export default App;
