
import React, { useState, useEffect, useCallback } from 'react';
import AnalyticsChart from './AnalyticsChart';
import AIWebsiteBuilder from './AIWebsiteBuilder';
import MarketingPage from '../app/dashboard/marketing/page';
import AcademyPage from '../app/dashboard/academy/page';
import PlayerLayout from '../app/dashboard/academy/[courseId]/page';
import HelpPage from '../app/dashboard/help/page'; 
import SettingsPage from '../app/dashboard/settings/page';
import QRISPayment from './QRISPayment';
import ProductManagement from './msme/ProductManagement';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { Language, translations } from '../translations';
import { Transaction } from '../types';
import { TrendingUp, Users, ShoppingCart, ArrowUpRight, Plus, RefreshCcw } from 'lucide-react';

interface MSMEDashboardProps {
  activeTab: string;
  lang: Language;
  transactions: Transaction[];
  onSimulateTransaction: (tx: Transaction) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

const MSMEDashboard: React.FC<MSMEDashboardProps> = ({ activeTab, lang, transactions, onSimulateTransaction }) => {
  const t = translations[lang];
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // Real-time Data State Simulation
  const [salesData, setSalesData] = useState<any[]>([]);
  const [visitorData, setVisitorData] = useState<any[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const generateData = useCallback(() => {
    const days = lang === 'id' ? ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const newSales = days.map((day, i) => ({
      name: day,
      sales: Math.floor(Math.random() * 500) + 300 + (i * 50) 
    }));

    const newVisitors = days.map((day, i) => ({
      name: day,
      visitors: Math.floor(Math.random() * 150) + 100 + (i * 20)
    }));

    return { newSales, newVisitors };
  }, [lang]);

  const refreshData = useCallback(() => {
    setIsRefreshing(true);
    const { newSales, newVisitors } = generateData();
    
    // Simulate network delay
    setTimeout(() => {
      setSalesData(newSales);
      setVisitorData(newVisitors);
      setIsRefreshing(false);
    }, 800);
  }, [generateData]);

  useEffect(() => {
    // Initial fetch
    const { newSales, newVisitors } = generateData();
    setSalesData(newSales);
    setVisitorData(newVisitors);

    // Simulated real-time polling every 30 seconds
    const interval = setInterval(() => {
      refreshData();
    }, 30000);

    return () => clearInterval(interval);
  }, [refreshData, generateData]);

  if (activeTab === 'website') return <AIWebsiteBuilder lang={lang} />;
  if (activeTab === 'marketing') return <MarketingPage />;
  if (activeTab === 'payment') return <QRISPayment lang={lang} transactions={transactions} onSimulateTransaction={onSimulateTransaction} />;
  if (activeTab === 'products') return <ProductManagement />;
  if (activeTab === 'settings') return <SettingsPage />; 
  if (activeTab === 'help') return <HelpPage />; 
  
  if (activeTab === 'learning') {
    if (selectedCourseId) {
      return (
        <PlayerLayout 
          courseId={selectedCourseId} 
          onBack={() => setSelectedCourseId(null)} 
          userName="Budi Santoso" 
        />
      );
    }
    return <AcademyPage lang={lang} onSelectCourse={setSelectedCourseId} />;
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Quick Stats Grid with Stagger */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard title={t.dashboard.stats.sales} value="Rp 4.520.000" growth="+12%" icon={<TrendingUp className="text-blue-600" />} />
        <StatCard title={t.dashboard.stats.visitors} value="1,240" growth="+8%" icon={<Users className="text-blue-600" />} />
        <StatCard title={t.dashboard.stats.orders} value={transactions.length.toString()} growth="+15%" icon={<ShoppingCart className="text-blue-600" />} />
        <StatCard title={t.dashboard.stats.mentoring} value="2 / 4" growth={lang === 'id' ? "Bulan Ini" : "This Month"} icon={<ArrowUpRight className="text-blue-600" />} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 relative group">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900 dark:text-white">
                {lang === 'id' ? 'Grafik Penjualan Mingguan' : 'Weekly Sales Chart'}
              </h3>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full border border-green-100 dark:border-green-800/30">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Live</span>
              </div>
            </div>
            <button 
              onClick={refreshData}
              disabled={isRefreshing}
              className={`text-blue-600 p-1.5 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-all ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <RefreshCcw size={16} />
            </button>
          </div>
          <AnalyticsChart type="line" data={salesData} />
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 relative group">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900 dark:text-white">
                {lang === 'id' ? 'Traffic Pengunjung' : 'Visitor Traffic'}
              </h3>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800/30">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Live</span>
              </div>
            </div>
            <button 
              onClick={refreshData}
              disabled={isRefreshing}
              className={`text-blue-600 p-1.5 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-all ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <RefreshCcw size={16} />
            </button>
          </div>
          <AnalyticsChart type="bar" data={visitorData} />
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-900 dark:text-white">
            {lang === 'id' ? 'Transaksi Terbaru' : 'Recent Transactions'}
          </h3>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
            <Plus size={20} />
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-slate-800">
                <th className="pb-4 font-semibold">{lang === 'id' ? 'Pelanggan' : 'Customer'}</th>
                <th className="pb-4 font-semibold">{lang === 'id' ? 'Produk' : 'Product'}</th>
                <th className="pb-4 font-semibold">{lang === 'id' ? 'Jumlah' : 'Amount'}</th>
                <th className="pb-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
              <AnimatePresence>
                {transactions.map(tx => (
                  <TransactionRow key={tx.id} name={tx.customer} product={tx.product} amount={`Rp ${tx.amount.toLocaleString('id-ID')}`} status={tx.status} lang={lang} />
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

const StatCard = ({ title, value, growth, icon }: { title: string, value: string, growth: string, icon: React.ReactNode }) => (
  <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        {icon}
      </div>
      <span className="text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
        {growth}
      </span>
    </div>
    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
    <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{value}</h3>
  </motion.div>
);

const TransactionRow = ({ name, product, amount, status, lang }: { name: string, product: string, amount: string, status: string, lang: string }) => (
  <motion.tr 
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 10 }}
    className="group hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
  >
    <td className="py-4">
      <p className="text-sm font-bold text-gray-900 dark:text-white">{name}</p>
    </td>
    <td className="py-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">{product}</p>
    </td>
    <td className="py-4">
      <p className="text-sm font-bold text-gray-900 dark:text-white">{amount}</p>
    </td>
    <td className="py-4">
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
        status === 'Berhasil' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
        status === 'Tertunda' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
        'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
      }`}>
        {status}
      </span>
    </td>
  </motion.tr>
);

export default MSMEDashboard;
