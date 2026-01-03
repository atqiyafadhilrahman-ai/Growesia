
"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';
import { Play, ArrowRight } from 'lucide-react';

const CharacterReveal = ({ lines }: { lines: string[] }) => {
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.02, delayChildren: 0.03 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150,
      },
    },
    hidden: {
      opacity: 0,
      y: 15,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150,
      },
    },
  };

  return (
    <div className="space-y-0.5">
      {lines.map((line, lIdx) => (
        <motion.h1 
          key={lIdx}
          variants={container} 
          initial="hidden" 
          animate="visible"
          custom={lIdx}
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tighter ${lIdx === 1 ? 'text-cyan-400' : 'text-white'}`}
        >
          {Array.from(line).map((letter, index) => (
            <motion.span key={index} variants={child} className="inline-block">
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h1>
      ))}
    </div>
  );
};

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Aurora Mesh Background */}
      <div className="absolute inset-0 bg-slate-950 pointer-events-none">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-cyan-500/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -150, 0],
            y: [0, -80, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] bg-purple-500/20 rounded-full blur-[120px]" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        <div className="space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-[10px] font-bold text-cyan-400 uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            The Future of MSME Digitalization
          </motion.div>

          <CharacterReveal lines={["Empowering Businesses", "Accelerating Growth"]} />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-base md:text-lg text-slate-400 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium"
          >
            Platform hibrida pertama yang menggabungkan <span className="text-white">Teknologi AI</span> dengan <span className="text-white">Pendampingan Mahasiswa</span> untuk skalabilitas UMKM Indonesia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <MagneticButton strength={25}>
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 group text-xs uppercase tracking-wider"
              >
                Mulai Sekarang <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </MagneticButton>
            
            <MagneticButton strength={15}>
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-black rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                <Play size={18} fill="currentColor" /> Lihat Demo
              </motion.button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating 3D Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            rotateY: -10,
            y: [0, -15, 0]
          }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 1 },
            rotateY: { duration: 1 },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative hidden lg:block"
          style={{ perspective: 1000 }}
        >
          <div className="relative z-10 bg-slate-900 rounded-[2.5rem] p-3 border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="bg-slate-950 rounded-[2rem] aspect-[16/10] overflow-hidden border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200" 
                alt="Growesia Dashboard" 
                className="w-full h-full object-cover opacity-50"
              />
            </div>
            {/* HUD Elements */}
            <div className="absolute top-8 left-8 p-3 bg-cyan-500/20 backdrop-blur-xl border border-cyan-400/30 rounded-xl">
               <div className="w-10 h-1 bg-cyan-400 mb-1.5 rounded-full" />
               <div className="w-6 h-1 bg-cyan-400/50 rounded-full" />
            </div>
          </div>
          {/* Back Glow */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-[3rem] blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};
