
"use client";

import React from 'react';
import { useStore } from '../store/useStore';
import { Navbar } from './landing/Navbar';
import { HeroSection } from './landing/HeroSection';
import { BentoGrid } from './landing/BentoGrid';
import { ProcessSection } from './landing/ProcessSection';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MagneticButton } from './ui/MagneticButton';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';

const LandingPage: React.FC = () => {
  const { lang, setView, login } = useStore();
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-slate-950 min-h-screen selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 origin-left z-[100]" 
        style={{ scaleX }} 
      />

      <Navbar />

      <main>
        <HeroSection />
        
        {/* Infinite Marquee Section */}
        <section className="py-20 border-y border-white/5 bg-slate-950 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />
          
          <div className="flex whitespace-nowrap gap-20 items-center opacity-20 select-none">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex gap-20 items-center animate-infinite-scroll">
                <span className="text-3xl font-black italic text-white tracking-tighter">UNIVERSITAS INDONESIA</span>
                <span className="text-3xl font-black italic text-white tracking-tighter">INSTITUT TEKNOLOGI BANDUNG</span>
                <span className="text-3xl font-black italic text-white tracking-tighter">XENDIT PAYMENTS</span>
                <span className="text-3xl font-black italic text-white tracking-tighter">BANK INDONESIA</span>
              </div>
            ))}
          </div>
        </section>

        <ProcessSection />

        <BentoGrid />

        {/* Dynamic CTA Section */}
        <section className="py-40 px-6 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
           
           <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
                  Ready to Go <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Digital?</span>
                </h2>
                <p className="text-xl text-slate-400 font-medium">Join 5,000+ MSMEs transforming their business with Growesia.</p>
              </motion.div>

              <MagneticButton strength={40}>
                <button 
                  onClick={() => login('msme' as any)}
                  className="px-16 py-8 bg-white text-slate-950 text-2xl font-black rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:scale-110 active:scale-95 transition-all flex items-center gap-4 mx-auto group"
                >
                   Get Started Free <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </MagneticButton>

              <div className="flex flex-wrap justify-center gap-8 pt-12 opacity-50">
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> Free Setup</div>
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> No Credit Card</div>
                 <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 size={20} className="text-cyan-500" /> Human Support</div>
              </div>
           </div>
        </section>
      </main>

      <footer className="py-24 px-6 border-t border-white/5 bg-slate-950/50">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 items-start text-left">
            <div className="md:col-span-2 space-y-6">
              <Logo size="md" className="brightness-150" />
              <p className="text-slate-500 max-w-xs font-medium leading-relaxed">The first hybrid platform combining AI Technology with Human Mentorship to scale Indonesian businesses.</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-black text-sm uppercase tracking-widest">Platform</h4>
              <button onClick={() => setView('about')} className="block text-slate-500 hover:text-cyan-400 transition-colors text-sm font-bold">About Us</button>
              <button onClick={() => setView('help')} className="block text-slate-500 hover:text-cyan-400 transition-colors text-sm font-bold">Help Center</button>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-black text-sm uppercase tracking-widest">Legal</h4>
              <button onClick={() => setView('privacy')} className="block text-slate-500 hover:text-cyan-400 transition-colors text-sm font-bold">Privacy Policy</button>
              <button className="block text-slate-500 hover:text-cyan-400 transition-colors text-sm font-bold">Terms of Service</button>
            </div>
         </div>
         <div className="max-w-7xl mx-auto pt-20 text-center border-t border-white/5 mt-20">
            <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">&copy; 2024 Growesia Indonesia. All rights reserved.</p>
         </div>
      </footer>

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

export default LandingPage;
