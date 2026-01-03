
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Users, Rocket } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { translations } from '../../translations';

export const ProcessSection = () => {
  const { lang } = useStore();
  const t = translations[lang].process;

  const steps = [
    {
      icon: <UserPlus className="text-cyan-400" size={32} />,
      title: t.step1Title,
      desc: t.step1Desc,
    },
    {
      icon: <Users className="text-purple-400" size={32} />,
      title: t.step2Title,
      desc: t.step2Desc,
    },
    {
      icon: <Rocket className="text-orange-400" size={32} />,
      title: t.step3Title,
      desc: t.step3Desc,
    },
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter"
          >
            {t.title}
          </motion.h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/5 -translate-y-1/2 hidden md:block">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.3, duration: 0.6 }}
                className="flex flex-col items-center text-center space-y-6 group"
              >
                <div className="relative">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-slate-800 border border-white/10 rounded-full flex items-center justify-center text-xs font-black text-white group-hover:bg-white group-hover:text-slate-950 transition-colors">
                    {idx + 1}
                  </div>
                  
                  {/* Icon Container */}
                  <div className="w-24 h-24 bg-slate-900 border border-white/10 rounded-[2rem] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 group-hover:-rotate-3">
                    <div className="p-4 bg-white/5 rounded-2xl">
                      {step.icon}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-black text-white tracking-tight">{step.title}</h3>
                  <p className="text-slate-400 font-medium leading-relaxed max-w-[280px] mx-auto">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
