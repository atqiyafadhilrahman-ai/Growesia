"use client";

import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { BentoGrid } from '../components/landing/BentoGrid';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MagneticButton } from '../components/ui/MagneticButton';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-slate-950 min-h-screen selection:bg-cyan-500 selection:text-slate-950">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 origin-left z-[100]" 
        style={{ scaleX }} 
      />

      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto">
          <Logo size="md" className="brightness-150" />
        </div>
        <div className="flex gap-4 pointer-events-auto">
           <button className="hidden md:block px-6 py-2 text-slate-400 font-bold hover:text-white transition">Login</button>
           <MagneticButton strength={20}>
             <button className="px-6 py-2 bg-white text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-colors">Join Now</button>
           </MagneticButton>
        </div>
      </nav>

      <main>
        <HeroSection />
        
        {/* Infinite Marquee Stub */}
        <section className="py-20 border-y border-white/5 bg-slate-950 overflow-hidden">
          <div className="flex whitespace-nowrap gap-20 items-center opacity-30 select-none">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex gap-20 items-center animate-infinite-scroll">
                <span className="text-3xl font-black italic text-white">UNIVERSITAS INDONESIA</span>
                <span className="text-3xl font-black italic text-white">ITB</span>
                <span className="text-3xl font-black italic text-white">XENDIT</span>
                <span className="text-3xl font-black italic text-white">BANK INDONESIA</span>
              </div>
            ))}
          </div>
        </section>

        <BentoGrid />

        {/* CTA Section */}
        <section className="py-40 px-6 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
           
           <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter">
                  Ready to Go <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Digital?</span>
                </h2>
                <p className="text-xl text-slate-400 font-medium">Join 5,000+ MSMEs transforming their business with Growesia.</p>
              </motion.div>

              <MagneticButton strength={40}>
                <button className="px-16 py-8 bg-white text-slate-950 text-2xl font-black rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:scale-110 active:scale-95 transition-all flex items-center gap-4 mx-auto group">
                   Get Started Free <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </MagneticButton>

              <div className="flex justify-center gap-8 pt-12 opacity-50">
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> Free Setup</div>
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> No Credit Card</div>
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> Human Support</div>
              </div>
           </div>
        </section>
      </main>

      <footer className="py-20 px-6 border-t border-white/5 text-center">
         <Logo size="sm" className="opacity-50 mx-auto mb-8" />
         <p className="text-slate-500 font-medium">&copy; 2024 Growesia Indonesia. All rights reserved.</p>
      </footer>

      {/* Use standard style tag with dangerouslySetInnerHTML to fix JSX prop errors on style tags */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      ` }} />
    </div>
  );
}
