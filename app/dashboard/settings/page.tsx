
"use client";

import React, { useState } from 'react';
import { ProfileForm } from '../../../components/settings/ProfileForm';
import { OperationalForm } from '../../../components/settings/OperationalForm';
import { 
  Store, 
  MapPin, 
  CreditCard, 
  Shield, 
  Bell, 
  Smartphone,
  ChevronRight,
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { id: 'profile', label: 'Profil Usaha', icon: <Store size={18} /> },
  { id: 'operational', label: 'Operasional', icon: <MapPin size={18} /> },
  { id: 'billing', label: 'Langganan', icon: <CreditCard size={18} /> },
  { id: 'security', label: 'Keamanan', icon: <Shield size={18} /> },
];

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [mentorAccess, setMentorAccess] = useState(true);

  return (
    <div className="animate-in fade-in duration-700 space-y-10 pb-32">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Pengaturan Toko</h2>
        <p className="text-gray-500">Kelola identitas digital dan operasional bisnis Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Navigation - Sidebar on Desktop, Horizontal on Mobile */}
        <nav className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide sticky top-24">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap lg:w-full ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 scale-[1.02]' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && <ChevronRight size={16} className="ml-auto hidden lg:block" />}
            </button>
          ))}
        </nav>

        {/* Content Area */}
        <main className="lg:col-span-9 space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <ProfileForm />
              </motion.div>
            )}

            {activeTab === 'operational' && (
              <motion.div key="operational" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <OperationalForm />
              </motion.div>
            )}

            {activeTab === 'billing' && (
              <motion.div key="billing" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="bg-blue-900 text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                     <Zap size={200} />
                   </div>
                   <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                      <div className="space-y-2">
                         <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">
                           Current Plan
                         </div>
                         <h3 className="text-4xl font-black italic">Growesia FREEMIUM</h3>
                         <p className="text-blue-200 text-sm">Gratis selamanya dengan fitur digitalisasi dasar.</p>
                      </div>
                      <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-500/30 transition-all active:scale-95">
                         Upgrade ke PRO
                      </button>
                   </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm">
                   <h4 className="font-bold text-gray-900 dark:text-white mb-6">Riwayat Pembayaran</h4>
                   <div className="text-center py-20 opacity-30 flex flex-col items-center">
                      <CreditCard size={48} className="mb-4" />
                      <p className="font-bold uppercase tracking-widest text-xs">Belum Ada Riwayat Tagihan</p>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div key="security" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="text-lg font-black text-gray-900 dark:text-white">Akses Pendamping Digital</h4>
                      <p className="text-sm text-gray-500">Izinkan Mahasiswa Pendamping membantu setup website & toko Anda.</p>
                    </div>
                    <button 
                      onClick={() => setMentorAccess(!mentorAccess)}
                      className={`w-14 h-8 rounded-full p-1 transition-colors ${mentorAccess ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-700'}`}
                    >
                      <div className={`w-6 h-6 bg-white rounded-full shadow-lg transition-transform ${mentorAccess ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50 flex gap-4 items-center">
                    <CheckCircle2 size={24} className="text-blue-600 shrink-0" />
                    <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Mentor saat ini: <span className="font-black">Andi Pratama (UI)</span></p>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-6">
                  <h4 className="font-black text-gray-900 dark:text-white">Ganti Kata Sandi</h4>
                  <div className="space-y-4">
                    <input type="password" placeholder="Kata Sandi Lama" className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
                    <input type="password" placeholder="Kata Sandi Baru" className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
                    <button className="w-full py-4 bg-gray-900 dark:bg-slate-800 text-white font-black rounded-2xl hover:bg-black transition">Perbarui Sandi</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
