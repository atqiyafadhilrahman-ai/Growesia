
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Target, Zap, ShieldCheck, Sparkles, Cpu, Users } from 'lucide-react';

export const StorySection = () => {
  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-slate-900/50 overflow-hidden relative">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-black uppercase tracking-widest">
            <Sparkles size={14} className="fill-current" /> Pendekatan Hibrida Growesia
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">
            Menghilangkan Hambatan <br/>
            <span className="text-blue-600">Digitalisasi UMKM.</span>
          </h2>
          <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-400 leading-relaxed space-y-4 font-medium">
            <p>
              Kami mengerti bahwa bagi banyak UMKM di Indonesia, teknologi seringkali terasa mengintimidasi. Itulah sebabnya Growesia tidak hanya memberikan "alat", tapi memberikan "solusi utuh".
            </p>
            <p>
              Model Hibrida kami menggabungkan <strong>Efisiensi AI</strong> untuk tugas-tugas teknis berat (seperti pembuatan website dan copy marketing) dengan <strong>Empati Manusia</strong> dari mahasiswa konsultan yang siap mendampingi operasional harian.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <Cpu className="text-blue-600 mb-4 transition-transform group-hover:scale-110" size={32} />
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Automasi AI</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">Luncurkan website, buat konten promo, dan kelola inventori dalam hitungan detik tanpa perlu keahlian coding.</p>
              <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-blue-600/10 rounded-full blur-xl" />
            </div>
            <div className="p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
              <Users className="text-orange-500 mb-4 transition-transform group-hover:scale-110" size={32} />
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Pendampingan</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">Dapatkan bimbingan 1-on-1 dari Mahasiswa Konsultan yang membantu Anda menavigasi setiap langkah digital.</p>
              <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-orange-500/10 rounded-full blur-xl" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white dark:border-slate-800">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
              alt="Kolaborasi UMKM dan Mahasiswa" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* HUD Elements for Aesthetic */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -left-10 bg-white dark:bg-slate-800 p-6 rounded-[2rem] shadow-2xl z-20 border border-gray-100 dark:border-slate-700 hidden md:block"
          >
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <Heart size={20} fill="currentColor" />
               </div>
               <div>
                  <p className="text-xs font-black text-gray-900 dark:text-white">Dukungan 24/7</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Online Support</p>
               </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-8 -right-8 bg-blue-600 p-8 rounded-[2.5rem] shadow-2xl z-20 text-white hidden sm:block"
          >
            <Target className="mb-2" size={32} />
            <p className="text-3xl font-black tracking-tighter">66 Juta</p>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">UMKM Indonesia</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
