
"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, Users, BarChart3, Globe, ShieldCheck, Zap } from 'lucide-react';

const BentoCard = ({ children, className = "", title, desc, icon: Icon }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXRel = (e.clientX - rect.left) / width - 0.5;
    const mouseYRel = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(mouseXRel);
    mouseY.set(mouseYRel);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden p-8 ${className}`}
    >
      <div style={{ transform: "translateZ(50px)" }} className="relative z-20 h-full flex flex-col justify-between">
        <div>
          <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl inline-block mb-6 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-500">
            <Icon size={28} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 font-medium leading-relaxed">{desc}</p>
        </div>
        
        {children}
      </div>

      {/* Glare Effect */}
      <motion.div 
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([mx, my]) => `radial-gradient(circle at ${(mx as number + 0.5) * 100}% ${(my as number + 0.5) * 100}%, rgba(255,255,255,0.1), transparent)`
          ),
        }}
        className="absolute inset-0 pointer-events-none z-10"
      />
    </motion.div>
  );
};

export const BentoGrid = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20 space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black text-white tracking-tighter"
        >
          Intelligence meets Empathy.
        </motion.h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">Everything you need to digitalize your business, simplified for the next generation of MSMEs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[350px]">
        {/* Card 1: AI Builder */}
        <BentoCard 
          className="md:col-span-2"
          title="Instant AI Website"
          desc="Describe your business and let our AI generate a high-converting landing page in seconds."
          icon={Globe}
        >
          <div className="mt-8 bg-slate-950/50 rounded-2xl p-6 font-mono text-xs text-cyan-400/80 border border-white/5 overflow-hidden">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <p className="animate-pulse">{`> Generating layout for "Seblak Juara"...`}</p>
            <p className="mt-2 text-slate-500">const theme = {`{ primary: "#0ea5e9", font: "Jakarta" }`}</p>
          </div>
        </BentoCard>

        {/* Card 2: Mentorship */}
        <BentoCard 
          title="Human Mentorship"
          desc="Access certified university students to guide your journey."
          icon={Users}
        >
          <div className="flex -space-x-3 mt-8">
            {[1,2,3,4].map(i => (
              <img 
                key={i} 
                src={`https://picsum.photos/seed/user${i}/100`} 
                className="w-12 h-12 rounded-full border-4 border-slate-900 shadow-xl" 
                alt="Avatar"
              />
            ))}
            <div className="w-12 h-12 rounded-full bg-cyan-500 border-4 border-slate-900 flex items-center justify-center text-slate-950 font-bold text-xs">+1k</div>
          </div>
        </BentoCard>

        {/* Card 3: Analytics */}
        <BentoCard 
          title="Smart Analytics"
          desc="Real-time insights into your sales, traffic, and growth metrics."
          icon={BarChart3}
        >
          <div className="mt-8 flex items-end gap-2 h-20">
            {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="flex-1 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t-lg"
              />
            ))}
          </div>
        </BentoCard>

        {/* Card 4: Payments */}
        <BentoCard 
          className="md:col-span-2"
          title="QRIS & Multi-Channel"
          desc="Unified payment gateway for all digital wallets in Indonesia. Instant settlement, no hidden fees."
          icon={Zap}
        >
           <div className="mt-8 grid grid-cols-4 gap-4 opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
             <div className="h-12 bg-white/5 rounded-xl flex items-center justify-center p-3 font-black text-white italic">GOPAY</div>
             <div className="h-12 bg-white/5 rounded-xl flex items-center justify-center p-3 font-black text-white italic">OVO</div>
             <div className="h-12 bg-white/5 rounded-xl flex items-center justify-center p-3 font-black text-white italic">DANA</div>
             <div className="h-12 bg-white/5 rounded-xl flex items-center justify-center p-3 font-black text-white italic">QRIS</div>
           </div>
        </BentoCard>
      </div>
    </section>
  );
};
