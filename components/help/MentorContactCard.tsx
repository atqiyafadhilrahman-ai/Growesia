
import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MessageCircle, AlertCircle, HelpCircle, GraduationCap } from 'lucide-react';

interface MentorContactCardProps {
  mentor?: {
    name: string;
    university: string;
    phone: string;
    avatar: string;
  };
  onRequestMentor?: () => void;
}

export const MentorContactCard: React.FC<MentorContactCardProps> = ({ mentor, onRequestMentor }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
        <GraduationCap size={120} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {mentor ? (
          <>
            <div className="relative mb-6">
              <img 
                src={mentor.avatar} 
                alt={mentor.name} 
                className="w-24 h-24 rounded-full border-4 border-blue-50 dark:border-slate-800 shadow-xl"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              </div>
            </div>
            <div className="space-y-1 mb-8">
              <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Pendamping Digital Anda</h4>
              <p className="text-2xl font-black text-gray-900 dark:text-white">{mentor.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{mentor.university}</p>
            </div>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-8 max-w-[240px]">
              "Ada masalah teknis atau butuh ide jualan? Tanya saya saja, ya!"
            </p>

            <button 
              className="w-full py-4 bg-[#25D366] text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-green-500/20 hover:scale-[1.02] transition active:scale-95"
              onClick={() => window.open(`https://wa.me/${mentor.phone}`, '_blank')}
            >
              <MessageCircle size={20} /> Chat via WhatsApp
            </button>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
              <UserCheck size={40} className="text-gray-300" />
            </div>
            <h4 className="text-xl font-black text-gray-900 dark:text-white mb-2">Belum Punya Mentor?</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-xs">
              Dapatkan pendampingan langsung dari Mahasiswa pilihan untuk bantu kembangkan bisnis Anda.
            </p>
            <button 
              className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition"
              onClick={onRequestMentor}
            >
              <HelpCircle size={20} /> Request Mentor Gratis
            </button>
          </>
        )}
      </div>
    </div>
  );
};
