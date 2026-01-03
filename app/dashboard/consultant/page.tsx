
import React, { useState } from 'react';
import { STUDENT_MOCK, ASSIGNED_CLIENTS } from '../../../data/student-mock';
import { ClientCard } from '../../../components/consultant/ClientCard';
import { LogbookForm } from '../../../components/consultant/LogbookForm';
import StudentSettingsPage from '../settings/student-page'; // Imported
import { 
  Trophy, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Clock, 
  Plus, 
  ChevronRight,
  ArrowUpRight,
  GraduationCap,
  Award,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConsultantDashboardProps {
  activeTab?: string;
}

const ConsultantDashboard: React.FC<ConsultantDashboardProps> = ({ activeTab = 'overview' }) => {
  const [showLogForm, setShowLogForm] = useState(false);
  const [currentXP, setCurrentXP] = useState(STUDENT_MOCK.xp);

  const handleLogSuccess = () => {
    setCurrentXP(prev => prev + 50);
  };

  // Route: Settings
  if (activeTab === 'settings') {
    return <StudentSettingsPage />;
  }

  // Route: Logs
  if (activeTab === 'logs') {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800">
         <h3 className="text-xl font-bold">Log Pendampingan</h3>
         <p className="text-gray-500">Segera hadir: Tampilan riwayat log lengkap.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Gamified Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <GraduationCap size={240} />
        </div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
          {/* Level & Profile */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src={`https://picsum.photos/seed/consultant/200`} alt="Avatar" className="w-20 h-20 rounded-full border-4 border-white/20 shadow-xl" />
                <div className="absolute -bottom-1 -right-1 bg-orange-500 text-white w-8 h-8 rounded-full border-2 border-indigo-950 flex items-center justify-center font-black text-xs">
                  {STUDENT_MOCK.level}
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black">{STUDENT_MOCK.name}</h1>
                <p className="text-blue-200/80 font-medium text-sm">{STUDENT_MOCK.university}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-blue-200">
                <span>XP Progress</span>
                <span>{currentXP} / {STUDENT_MOCK.nextLevelXp} XP</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentXP / STUDENT_MOCK.nextLevelXp) * 100}%` }}
                  className="h-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.6)]"
                />
              </div>
              <p className="text-[10px] text-blue-300 italic opacity-70">
                {STUDENT_MOCK.nextLevelXp - currentXP} XP lagi menuju Level {STUDENT_MOCK.level + 1}
              </p>
            </div>
            
            <div className="flex gap-3">
              {STUDENT_MOCK.badges.map(badge => (
                <div key={badge.id} className="group relative">
                  <div className={`p-2 bg-white/10 rounded-xl border border-white/5 hover:bg-white/20 transition cursor-help`}>
                     {badge.name === 'First Sale Hero' && <Zap size={16} className="text-blue-400" />}
                     {badge.name === 'Tech Enabler' && <Award size={16} className="text-yellow-400" />}
                     {badge.name === 'Growth Master' && <TrendingUp size={16} className="text-green-400" />}
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-[8px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {badge.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-fit">
            <StatBox icon={<Clock className="text-blue-400" />} value={`${STUDENT_MOCK.stats.mentoringHours}`} label="Jam Mentoring" />
            <StatBox icon={<Users className="text-orange-400" />} value={`${STUDENT_MOCK.stats.assignedMSMEs}`} label="UMKM Binaan" />
            <StatBox icon={<TrendingUp className="text-green-400" />} value={`+${STUDENT_MOCK.stats.revenueImpact}%`} label="Impact Omset" />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Client List */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex justify-between items-end">
            <div>
               <h2 className="text-2xl font-black text-gray-900 dark:text-white">Klien Saya</h2>
               <p className="text-sm text-gray-500">Kelola dan pantau progress digital UMKM binaan Anda.</p>
            </div>
            <button 
              onClick={() => setShowLogForm(true)}
              className="px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl flex items-center gap-2 shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition"
            >
              <Plus size={18} /> Catat Kegiatan
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ASSIGNED_CLIENTS.map(client => (
              <ClientCard key={client.id} client={client} onClick={() => console.log('Open', client.id)} />
            ))}
          </div>
        </div>

        {/* Right: Sidebar / Tasks */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm">
              <h3 className="font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Trophy size={20} className="text-orange-500" />
                Next Challenges
              </h3>
              <div className="space-y-4">
                <ChallengeItem label="Sertifikasi 3 UMKM" xp="200" progress={66} />
                <ChallengeItem label="5 Kunjungan On-site" xp="150" progress={40} />
                <ChallengeItem label="Website Launching" xp="300" progress={10} />
              </div>
           </div>

           <div className="bg-blue-600 dark:bg-blue-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Sparkles size={160} />
              </div>
              <h4 className="font-black text-xl mb-2">Butuh Bantuan?</h4>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed opacity-80">Hubungi koordinator Growesia jika Anda menemui kesulitan dalam pendampingan di lapangan.</p>
              <button className="w-full py-4 bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl font-bold text-xs hover:bg-white/30 transition">
                Kontak Koordinator
              </button>
           </div>
        </div>
      </div>

      {/* Logbook Modal Overlay */}
      <AnimatePresence>
        {showLogForm && (
          <LogbookForm 
            onClose={() => setShowLogForm(false)} 
            onSuccess={handleLogSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const StatBox = ({ icon, value, label }: any) => (
  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] text-center space-y-2 min-w-[140px]">
    <div className="flex justify-center mb-1">{icon}</div>
    <div className="text-2xl font-black">{value}</div>
    <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 leading-none">{label}</div>
  </div>
);

const ChallengeItem = ({ label, xp, progress }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center text-[11px] font-bold">
      <span className="text-gray-900 dark:text-white">{label}</span>
      <span className="text-orange-500">+{xp} XP</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        className="h-full bg-blue-600"
      />
    </div>
  </div>
);

export default ConsultantDashboard;
