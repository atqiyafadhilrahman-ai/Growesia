
import React from 'react';
import { Award, Download, Share2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface CertificateCardProps {
  userName: string;
  courseTitle: string;
  date: string;
  code: string;
  onDownload?: () => void;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ userName, courseTitle, date, code, onDownload }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[2.5rem] border-8 border-blue-50 dark:border-slate-800 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-600/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 text-center space-y-8">
          <div className="flex justify-center">
            <div className="p-4 bg-blue-600 rounded-full shadow-xl shadow-blue-500/30">
              <Award size={48} className="text-white" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em]">Sertifikat Kelulusan</h4>
            <p className="text-gray-400 text-sm">Growesia Academy Official</p>
          </div>

          <div className="space-y-4">
            <p className="text-gray-500 italic">Diberikan kepada:</p>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white font-serif">{userName}</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>

          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
            Telah berhasil menyelesaikan seluruh modul pelatihan <br/>
            <span className="font-bold text-gray-900 dark:text-white">"{courseTitle}"</span> <br/>
            dengan predikat Sangat Memuaskan.
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-end pt-12 text-left border-t border-gray-100 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Tanggal Terbit</p>
              <p className="font-bold text-gray-900 dark:text-white">{date}</p>
            </div>
            <div className="text-center sm:text-right space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-bold">ID Sertifikat</p>
              <p className="font-mono text-xs text-blue-600 font-bold">{code}</p>
            </div>
          </div>

          <div className="absolute bottom-12 right-12 opacity-10">
             <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='25' fill='%23D1A12A'/><text x='50%' y='50%' dominant-baseline='central' text-anchor='middle' font-family='Inter, sans-serif' font-weight='900' font-size='70' fill='white'>G</text></svg>" className="w-24 h-24" />
          </div>
        </div>
      </motion.div>

      <div className="flex gap-4 justify-center">
        <button 
          onClick={onDownload}
          className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <Download size={20} /> Unduh PDF
        </button>
        <button className="px-8 py-3 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl border border-gray-100 dark:border-slate-700 flex items-center gap-2 hover:bg-gray-50 transition">
          <Share2 size={20} /> Bagikan
        </button>
      </div>
    </div>
  );
};

export default CertificateCard;
