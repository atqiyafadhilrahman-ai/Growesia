
import React from 'react';
import { ClientAssignment } from '../../data/student-mock';
import { 
  Utensils, 
  ShoppingBag, 
  Wrench, 
  Palette, 
  Calendar, 
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Kuliner: <Utensils size={18} />,
  Fashion: <ShoppingBag size={18} />,
  Jasa: <Wrench size={18} />,
  Kerajinan: <Palette size={18} />,
};

const healthMap = {
  Good: { color: 'text-green-600 bg-green-50', icon: <CheckCircle2 size={12} />, label: 'Sehat' },
  Warning: { color: 'text-yellow-600 bg-yellow-50', icon: <AlertTriangle size={12} />, label: 'Perlu Perhatian' },
  Critical: { color: 'text-red-600 bg-red-50', icon: <AlertCircle size={12} />, label: 'Kritis' },
};

export const ClientCard: React.FC<{ client: ClientAssignment; onClick: () => void }> = ({ client, onClick }) => {
  const health = healthMap[client.healthScore];

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-slate-900 rounded-[2rem] border border-gray-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400`}>
          {iconMap[client.sector]}
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1.5 ${health.color}`}>
          {health.icon}
          {health.label}
        </div>
      </div>

      <div className="space-y-1 mb-6">
        <h4 className="text-lg font-black text-gray-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">
          {client.businessName}
        </h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{client.ownerName} • {client.sector}</p>
      </div>

      <div className="space-y-3 pt-4 border-t border-gray-50 dark:border-slate-800">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400 font-bold uppercase tracking-wider">Progress Digital</span>
          <span className="font-black text-blue-600">{client.progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${client.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-blue-600 rounded-full"
          />
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-2">
          <Calendar size={12} />
          <span>Terakhir aktif: {client.lastActivity}</span>
        </div>
      </div>

      <div className="mt-6">
        <button className="w-full py-3 bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-all">
          Buka Workspace <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};
