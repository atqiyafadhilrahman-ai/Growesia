
"use client";

import React, { useState } from 'react';
import { StudentProfileForm } from '../../../components/settings/StudentProfileForm';
import { StudentAvailabilityForm } from '../../../components/settings/StudentAvailabilityForm';
import { 
  User, 
  Clock, 
  Wallet, 
  Shield, 
  ChevronRight,
  Sparkles,
  CreditCard,
  Building
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { id: 'profile', label: 'Profil Akademik', icon: <User size={18} /> },
  { id: 'availability', label: 'Ketersediaan', icon: <Clock size={18} /> },
  { id: 'payout', label: 'Insentif & Payout', icon: <Wallet size={18} /> },
  { id: 'security', label: 'Keamanan', icon: <Shield size={18} /> },
];

const StudentSettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="animate-in fade-in duration-700 space-y-10 pb-32">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Pengaturan Pendamping</h2>
        <p className="text-gray-500">Kelola identitas akademik, jadwal, dan pencairan insentif Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <nav className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide sticky top-24">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap lg:w-full ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && <ChevronRight size={16} className="ml-auto hidden lg:block" />}
            </button>
          ))}
        </nav>

        <main className="lg:col-span-9">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <StudentProfileForm />
              </motion.div>
            )}

            {activeTab === 'availability' && (
              <motion.div key="availability" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <StudentAvailabilityForm />
              </motion.div>
            )}

            {activeTab === 'payout' && (
              <motion.div key="payout" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="bg-orange-600 text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700"><Sparkles size={200} /></div>
                   <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="space-y-2">
                         <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">Total Earned</div>
                         <h3 className="text-4xl font-black italic">Rp 1.250.000</h3>
                         <p className="text-orange-100 text-sm">Insentif pendampingan periode Maret 2024.</p>
                      </div>
                      <button className="px-8 py-4 bg-white text-orange-600 font-black rounded-2xl shadow-xl hover:bg-orange-50 transition active:scale-95">Tarik Dana</button>
                   </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-8">
                   <h4 className="font-bold text-gray-900 dark:text-white">Rekening Pencairan</h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nama Bank</label>
                        <select className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                           <option>Bank Mandiri</option>
                           <option>Bank BCA</option>
                           <option>Bank BNI</option>
                           <option>Bank BRI</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nomor Rekening</label>
                        <input className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="123-xxxx-xxx" />
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div key="security" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-6">
                  <h4 className="font-black text-gray-900 dark:text-white">Ganti Kata Sandi</h4>
                  <div className="space-y-4">
                    <input type="password" placeholder="Sandi Lama" className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
                    <input type="password" placeholder="Sandi Baru" className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" />
                    <button className="w-full py-4 bg-gray-900 dark:bg-slate-800 text-white font-black rounded-2xl hover:bg-black transition">Perbarui Kata Sandi</button>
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

export default StudentSettingsPage;
