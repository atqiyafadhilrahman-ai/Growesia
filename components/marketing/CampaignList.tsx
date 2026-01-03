
import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Mail, 
  MoreVertical, 
  Edit3, 
  Eye, 
  Calendar, 
  Users,
  CheckCircle2,
  Clock,
  FileText
} from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'Sent' | 'Scheduled' | 'Draft';
  scheduledAt: string;
  channel: 'wa' | 'email';
  audience: number;
}

const CAMPAIGNS: Campaign[] = [
  { id: '1', name: 'Promo Ramadhan Seblak Iga', status: 'Sent', scheduledAt: '15 Mar 2024, 10:00', channel: 'wa', audience: 120 },
  { id: '2', name: 'Flash Sale Akhir Bulan', status: 'Scheduled', scheduledAt: '30 Mar 2024, 09:00', channel: 'wa', audience: 150 },
  { id: '3', name: 'Newsletter Bulanan Maret', status: 'Draft', scheduledAt: '-', channel: 'email', audience: 85 },
];

export const CampaignList = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black text-gray-900 dark:text-white">Riwayat & Jadwal Kampanye</h3>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{CAMPAIGNS.length} Total</span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {CAMPAIGNS.map((campaign, idx) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-[2rem] shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-2xl ${
                  campaign.channel === 'wa' 
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400' 
                    : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                }`}>
                  {campaign.channel === 'wa' ? <MessageSquare size={20} /> : <Mail size={20} />}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {campaign.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {campaign.scheduledAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {campaign.audience} Penerima
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
                <div className="flex items-center gap-2">
                  <StatusBadge status={campaign.status} />
                </div>
                
                <div className="flex items-center gap-1">
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl transition" title="Lihat Detail">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition" title="Edit Kampanye">
                    <Edit3 size={18} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-xl transition">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {CAMPAIGNS.length === 0 && (
        <div className="text-center py-20 bg-gray-50 dark:bg-slate-900/50 rounded-[2.5rem] border-2 border-dashed border-gray-200 dark:border-slate-800">
          <FileText size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-bold">Belum ada riwayat kampanye.</p>
          <p className="text-xs text-gray-400">Buat kampanye pertama Anda menggunakan wizard di atas.</p>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: Campaign['status'] }) => {
  const configs = {
    Sent: { icon: <CheckCircle2 size={12} />, label: 'Terkirim', style: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' },
    Scheduled: { icon: <Clock size={12} />, label: 'Terjadwal', style: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
    Draft: { icon: <FileText size={12} />, label: 'Draft', style: 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400' },
  };

  const config = configs[status];

  return (
    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1.5 ${config.style}`}>
      {config.icon}
      {config.label}
    </div>
  );
};
