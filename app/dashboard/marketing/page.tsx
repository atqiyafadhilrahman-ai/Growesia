
import React, { useState } from 'react';
import CampaignWizard from '../../../components/marketing/CampaignWizard';
import { CampaignList } from '../../../components/marketing/CampaignList';
import { 
  BarChart3, 
  Target, 
  Users, 
  MessageSquare, 
  Zap, 
  Calendar, 
  ArrowUpRight, 
  Clock,
  Sparkles,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MarketingPage = () => {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'automation'>('campaigns');
  const [showWizard, setShowWizard] = useState(false);

  const stats = [
    { label: 'Total Pesan Terkirim', value: '1.240', growth: '+12%', icon: <MessageSquare size={20} />, color: 'text-blue-600' },
    { label: 'Konversi Penjualan', value: 'Rp 5.4M', growth: '+8.2%', icon: <Target size={20} />, color: 'text-green-600' },
    { label: 'ROI Kampanye', value: '+24%', growth: '+4%', icon: <BarChart3 size={20} />, color: 'text-orange-600' },
  ];

  const contentVariants = {
    initial: { opacity: 0, x: 10 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10 },
    transition: { duration: 0.3, ease: "easeOut" }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 bg-gray-50 dark:bg-slate-800 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                <ArrowUpRight size={14} />
                {stat.growth}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-slate-800">
        <button 
          onClick={() => setActiveTab('campaigns')}
          className={`px-8 py-4 font-bold text-sm transition-all border-b-2 relative ${
            activeTab === 'campaigns' 
              ? 'text-blue-600' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Kampanye & Broadcast
          {activeTab === 'campaigns' && (
            <motion.div 
              layoutId="active-marketing-tab" 
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" 
            />
          )}
        </button>
        <button 
          onClick={() => setActiveTab('automation')}
          className={`px-8 py-4 font-bold text-sm transition-all border-b-2 relative ${
            activeTab === 'automation' 
              ? 'text-blue-600' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Otomatisasi (Smart Triggers)
          {activeTab === 'automation' && (
            <motion.div 
              layoutId="active-marketing-tab" 
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" 
            />
          )}
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-8 relative min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeTab === 'campaigns' ? (
            <motion.div
              key="campaigns"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={contentVariants}
              className="space-y-12"
            >
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
                {!showWizard ? (
                  <div className="text-center space-y-6 py-6">
                    <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto">
                      <Plus size={32} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">Buat Kampanye Baru</h3>
                      <p className="text-sm text-gray-500 max-w-xs mx-auto">Luncurkan promosi via WhatsApp atau Email dengan bantuan AI Generator.</p>
                    </div>
                    <button 
                      onClick={() => setShowWizard(true)}
                      className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition"
                    >
                      Mulai Sekarang
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center pb-6 border-b border-gray-50 dark:border-slate-800">
                      <h3 className="text-xl font-black">AI Campaign Wizard</h3>
                      <button onClick={() => setShowWizard(false)} className="text-xs font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest">Batal</button>
                    </div>
                    <CampaignWizard />
                  </div>
                )}
              </div>

              <CampaignList />
            </motion.div>
          ) : (
            <motion.div
              key="automation"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={contentVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AutomationCard 
                title="Welcome Message" 
                desc="Kirim pesan otomatis saat pelanggan baru mendaftar." 
                icon={<Sparkles size={24} className="text-blue-500" />}
                enabled={true}
              />
              <AutomationCard 
                title="Abandoned Cart" 
                desc="Ingatkan pelanggan yang lupa checkout setelah 1 jam." 
                icon={<Clock size={24} className="text-orange-500" />}
                enabled={false}
              />
              <AutomationCard 
                title="Birthday Treat" 
                desc="Kirim voucher diskon saat ulang tahun pelanggan." 
                icon={<Zap size={24} className="text-yellow-500" />}
                enabled={true}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const AutomationCard = ({ title, desc, icon, enabled }: { title: string, desc: string, icon: React.ReactNode, enabled: boolean }) => {
  const [isOn, setIsOn] = useState(enabled);
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl">{icon}</div>
        <button 
          onClick={() => setIsOn(!isOn)}
          className={`w-12 h-6 rounded-full p-1 transition-colors ${isOn ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-700'}`}
        >
          <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isOn ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
      </div>
      <h4 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
};

export default MarketingPage;
