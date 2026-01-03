
"use client";

import React, { useState, useEffect } from 'react';
import Logo from '../../components/Logo';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    text: "Sejak pakai Growesia, omset naik 30% dan saya jadi ngerti digital marketing tanpa ribet.",
    author: "Bu Ani",
    role: "Pemilik Katering Berkah"
  },
  {
    text: "Membantu UMKM bukan cuma soal kasih alat, tapi bimbingan. Growesia mempermudah tugas saya sebagai mentor.",
    author: "Dimas",
    role: "Mahasiswa Consultant (ITB)"
  }
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side: Visual & Social Proof */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-900 relative overflow-hidden flex-col justify-between p-16">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-400 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10">
          <Logo size="lg" className="brightness-200" />
          <h2 className="text-4xl font-black text-white mt-12 leading-tight">
            Digitalisasi UMKM Indonesia <br/>
            <span className="text-blue-300 italic tracking-tighter">Lebih Mudah & Terarah.</span>
          </h2>
        </div>

        <div className="relative z-10 max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <Quote size={48} className="text-blue-400 opacity-50" />
              <p className="text-xl text-blue-100 font-medium leading-relaxed italic">
                "{TESTIMONIALS[index].text}"
              </p>
              <div>
                <p className="text-white font-bold">{TESTIMONIALS[index].author}</p>
                <p className="text-blue-300 text-sm">{TESTIMONIALS[index].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-blue-400' : 'w-2 bg-blue-700'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Right Side: Auth Forms */}
      <main className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 animate-in fade-in duration-700">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex justify-center mb-12">
            <Logo size="md" />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
