
import React, { ReactNode } from 'react';
import { User, UserRole } from '../types';
import { Language, translations } from '../translations';
import Logo from './Logo';
import PageWrapper from './PageWrapper';
import { SupportFAB } from './help/SupportFAB'; 
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Globe, 
  CreditCard, 
  Megaphone, 
  BookOpen, 
  Users, 
  LogOut, 
  Settings,
  Sun,
  Moon,
  Languages,
  HelpCircle,
  Package
} from 'lucide-react';

interface DashboardLayoutProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  children: ReactNode;
  lang: Language;
  setLang: (l: Language) => void;
  theme: 'light' | 'dark';
  setTheme: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  user, activeTab, setActiveTab, onLogout, children, lang, setLang, theme, setTheme 
}) => {
  const t = translations[lang];
  const isMSME = user.role === UserRole.MSME;

  const menuItems = isMSME ? [
    { id: 'overview', label: t.dashboard.overview, icon: <LayoutDashboard size={20} /> },
    { id: 'website', label: t.dashboard.website, icon: <Globe size={20} /> },
    { id: 'payment', label: t.dashboard.payment, icon: <CreditCard size={20} /> },
    { id: 'products', label: t.dashboard.products, icon: <Package size={20} /> },
    { id: 'marketing', label: t.dashboard.marketing, icon: <Megaphone size={20} /> },
    { id: 'learning', label: t.dashboard.learning, icon: <BookOpen size={20} /> },
    { id: 'settings', label: t.nav.settings, icon: <Settings size={20} /> },
    { id: 'help', label: t.nav.help, icon: <HelpCircle size={20} /> },
  ] : [
    { id: 'overview', label: 'My Clients', icon: <Users size={20} /> },
    { id: 'logs', label: 'Mentoring Logs', icon: <BookOpen size={20} /> },
    { id: 'performance', label: 'Performance', icon: <LayoutDashboard size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
    { id: 'help', label: 'Help', icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="flex w-full min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 sticky top-0 h-screen">
        <div className="p-6 border-b border-gray-100 dark:border-slate-800">
          <Logo size="md" />
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800'
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-slate-800 space-y-2">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition active:scale-95"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">{t.nav.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-40 h-16 shadow-sm">
          <div className="flex items-center gap-4">
             <div className="md:hidden"><Logo size="sm" /></div>
             <h2 className="text-sm font-black text-gray-900 dark:text-white capitalize hidden md:block tracking-widest uppercase opacity-40">
              {activeTab.replace('-', ' ')}
            </h2>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex items-center gap-2">
               <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={setTheme}
                className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all group"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </motion.button>
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all text-[10px] font-black uppercase tracking-widest">
                  <Languages size={14} />
                  {lang}
                </button>
                <div className="absolute right-0 mt-2 w-28 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-xl hidden group-hover:block overflow-hidden z-50">
                   <button onClick={() => setLang('id')} className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors">ID</button>
                   <button onClick={() => setLang('en')} className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors">EN</button>
                </div>
              </div>
            </div>

            <div className="h-6 w-[1px] bg-gray-200 dark:bg-slate-800 mx-2 hidden sm:block"></div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-gray-900 dark:text-white leading-none">{user.fullName}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">{user.role}</p>
              </div>
              <img src={user.avatarUrl} alt="Avatar" className="w-9 h-9 rounded-full border-2 border-blue-100 dark:border-slate-700" />
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait" initial={false}>
            {/* 
              Kritikal: Memberikan 'key' pada PageWrapper agar AnimatePresence 
              mengetahui bahwa konten telah berubah dan perlu menjalankan animasi transisi.
            */}
            <PageWrapper key={activeTab} id={activeTab}>
              {children}
            </PageWrapper>
          </AnimatePresence>
        </div>

        <SupportFAB />

        {/* Mobile Navbar */}
        <nav className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 flex justify-around p-2 sticky bottom-0 z-50 h-20">
          {menuItems.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all ${
                activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400'
              }`}
            >
              {item.icon}
              <span className="text-[8px] mt-1 font-black uppercase tracking-widest">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default DashboardLayout;
