
import React, { useState } from 'react';
import AnalyticsChart from './AnalyticsChart';
import { Language } from '../translations';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Star,
  ChevronRight,
  ClipboardList
} from 'lucide-react';

const mockClients = [
  { id: '1', name: 'Budi Santoso', business: 'Seblak Juara Bandung', revenue: 4500000, growth: 12 },
  { id: '2', name: 'Siti Aminah', business: 'Aminah Fashion', revenue: 8200000, growth: -5 },
  { id: '3', name: 'Dedi Kusuma', business: 'Kerajinan Bambu Lembang', revenue: 2100000, growth: 25 },
];

const StudentDashboard: React.FC<{ activeTab: string; lang: Language }> = ({ activeTab, lang }) => {
  const [selectedClient, setSelectedClient] = useState<any>(null);

  if (activeTab === 'logs') return <MentorshipLog lang={lang} />;
  if (activeTab === 'performance') return <PerformanceSummary lang={lang} />;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Client List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Users size={20} className="text-blue-600 dark:text-blue-400" />
              {lang === 'id' ? `Klien Saya (${mockClients.length})` : `My Clients (${mockClients.length})`}
            </h3>
            <div className="space-y-2">
              {mockClients.map(client => (
                <button 
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    selectedClient?.id === client.id 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-100 dark:ring-blue-900/40' 
                      : 'border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <p className="font-bold text-gray-900 dark:text-white">{client.business}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{client.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-orange-500 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
            <div>
              <p className="text-xs opacity-80 uppercase font-bold tracking-wider">{lang === 'id' ? 'Skor Mentoring' : 'Mentoring Score'}</p>
              <p className="text-3xl font-extrabold">4.8 / 5</p>
            </div>
            <Star size={40} className="text-orange-300 fill-orange-300" />
          </div>
        </div>

        {/* Client Details / Overview */}
        <div className="lg:col-span-2 space-y-6">
          {selectedClient ? (
            <>
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{selectedClient.business}</h2>
                    <p className="text-gray-500 dark:text-gray-400">{lang === 'id' ? 'Pemilik' : 'Owner'}: {selectedClient.name}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full font-bold text-sm ${selectedClient.growth > 0 ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}`}>
                    Growth: {selectedClient.growth > 0 ? '+' : ''}{selectedClient.growth}%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{lang === 'id' ? 'Total Omset Bulan Ini' : 'Total Revenue This Month'}</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-400">Rp {selectedClient.revenue.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{lang === 'id' ? 'Status Pendampingan' : 'Mentorship Status'}</p>
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{lang === 'id' ? 'Aktif (Minggu 3)' : 'Active (Week 3)'}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-slate-800">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">{lang === 'id' ? 'Grafik Pertumbuhan Penjualan' : 'Sales Growth Chart'}</h4>
                  <AnalyticsChart type="line" data={[
                    { name: 'W1', sales: selectedClient.revenue * 0.2 },
                    { name: 'W2', sales: selectedClient.revenue * 0.35 },
                    { name: 'W3', sales: selectedClient.revenue * 0.45 },
                  ]} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button className="py-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-700 transition">
                  <MessageSquare size={20} className="text-blue-600 dark:text-blue-400" />
                  {lang === 'id' ? 'Hubungi Klien' : 'Contact Client'}
                </button>
                <button className="py-4 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                  <ClipboardList size={20} />
                  {lang === 'id' ? 'Buat Laporan Harian' : 'Create Daily Report'}
                </button>
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 h-[500px] flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 dark:border-slate-700 text-gray-400 dark:text-gray-600">
              <Users size={48} className="mb-4 opacity-20" />
              <p>{lang === 'id' ? 'Pilih klien untuk melihat detail performa' : 'Select a client to view performance details'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const MentorshipLog: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 space-y-6">
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{lang === 'id' ? 'Input Log Pendampingan' : 'Input Mentorship Log'}</h3>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{lang === 'id' ? 'Pilih Klien' : 'Select Client'}</label>
        <select className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white">
          <option>Budi Santoso (Seblak Juara)</option>
          <option>Siti Aminah (Aminah Fashion)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{lang === 'id' ? 'Aktivitas Hari Ini' : 'Today\'s Activity'}</label>
        <textarea 
          rows={4} 
          placeholder={lang === 'id' ? "Jelaskan apa saja yang telah didiskusikan..." : "Describe what was discussed..."}
          className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
        ></textarea>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{lang === 'id' ? 'Upload Foto Kegiatan (Opsional)' : 'Upload Activity Photo (Optional)'}</label>
        <div className="border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl p-8 text-center text-gray-400 dark:text-gray-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer">
          {lang === 'id' ? 'Klik untuk upload foto' : 'Click to upload photo'}
        </div>
      </div>
      <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition">
        {lang === 'id' ? 'Simpan Log Aktivitas' : 'Save Activity Log'}
      </button>
    </div>
  </div>
);

const PerformanceSummary: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="space-y-8">
     <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{lang === 'id' ? 'Ringkasan Performa Mahasiswa' : 'Student Performance Summary'}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="p-6 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
              <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">{lang === 'id' ? 'Klien Meningkat' : 'Growing Clients'}</p>
              <p className="text-3xl font-extrabold text-blue-900 dark:text-blue-200">2 / 3</p>
           </div>
           <div className="p-6 bg-green-50 dark:bg-green-900/30 rounded-2xl">
              <p className="text-sm text-green-600 dark:text-green-400 mb-1">{lang === 'id' ? 'Total Growth Dibantu' : 'Total Growth Assisted'}</p>
              <p className="text-3xl font-extrabold text-green-900 dark:text-green-200">+15.4%</p>
           </div>
           <div className="p-6 bg-orange-50 dark:bg-orange-900/30 rounded-2xl">
              <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">{lang === 'id' ? 'Poin Gamifikasi' : 'Gamification Points'}</p>
              <p className="text-3xl font-extrabold text-orange-900 dark:text-orange-200">1,250 XP</p>
           </div>
        </div>
     </div>

     <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
        <h4 className="font-bold text-gray-900 dark:text-white mb-4">{lang === 'id' ? 'Target Bulan Ini' : 'Monthly Targets'}</h4>
        <div className="space-y-4">
           <div>
              <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-600 dark:text-gray-400">{lang === 'id' ? 'Sertifikasi Klien' : 'Client Certification'}</span>
                 <span className="font-bold dark:text-white">2/3</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                 <div className="bg-blue-600 h-full w-[66%]"></div>
              </div>
           </div>
           <div>
              <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-600 dark:text-gray-400">{lang === 'id' ? 'Kunjungan On-site' : 'On-site Visits'}</span>
                 <span className="font-bold dark:text-white">4/4</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                 <div className="bg-green-500 h-full w-[100%]"></div>
              </div>
           </div>
        </div>
     </div>
  </div>
);

export default StudentDashboard;
