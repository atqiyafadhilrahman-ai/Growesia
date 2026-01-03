
import React from 'react';
import PrivacyPolicyPage from '../app/privacy/page';
import { ChevronLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="relative">
      {/* Floating Back Button */}
      <div className="fixed top-6 left-6 z-[100] hidden md:block">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-blue-600 dark:text-blue-400 font-bold rounded-2xl shadow-2xl hover:bg-gray-50 transition-all active:scale-95 group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Beranda
        </button>
      </div>

      {/* Mobile Back Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-[100] flex items-center px-6 border-b border-gray-100 dark:border-slate-800">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold">
          <ChevronLeft size={20} />
          Kembali
        </button>
      </div>

      <PrivacyPolicyPage />
    </div>
  );
};

export default PrivacyPolicy;
