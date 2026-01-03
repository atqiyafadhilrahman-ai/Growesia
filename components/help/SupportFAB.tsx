
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const SupportFAB = () => {
  return (
    <motion.button 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => window.open('https://wa.me/6282123456789', '_blank')}
      className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-[100] w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageCircle size={30} fill="currentColor" />
      <div className="absolute right-full mr-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 px-4 py-2 rounded-xl text-xs font-black text-gray-900 dark:text-white shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
        Bantuan Langsung (CS)
      </div>
    </motion.button>
  );
};
