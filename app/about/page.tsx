"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { StorySection } from '../../components/about/StorySection';
import { TeamGrid } from '../../components/about/TeamGrid';
import { 
  Rocket, 
  GraduationCap, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Target, 
  Eye, 
  Award,
  Cpu,
  Users,
  CheckCircle2
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 dark:from-slate-900 dark:to-slate-950 text-white py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase"
          >
            <Sparkles size={16} className="text-orange-400" /> Memberdayakan Bangsa Melalui Digital
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black leading-tight tracking-tight"
          >
            Teknologi Hebat, <br/>
            <span className="text-blue-300">Sentuhan Manusia.</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto opacity-80 leading-relaxed font-medium"
          >
            Growesia lahir dari keyakinan bahwa digitalisasi UMKM bukan hanya soal aplikasi, tapi soal keberlanjutan dan bimbingan yang nyata.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[3rem] bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 space-y-6"
          >
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
              <Eye size={28} />
            </div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white">Visi Kami</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
              Menjadi katalisator utama transformasi digital UMKM Indonesia, menciptakan ekosistem di mana teknologi canggih dan modal intelektual mahasiswa bersinergi untuk kemakmuran nasional.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[3rem] bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 space-y-6"
          >
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
              <Target size={28} />
            </div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white">Misi Kami</h3>
            <ul className="space-y-4">
              {[
                "Menyediakan alat SaaS All-in-One yang intuitif bagi UMKM.",
                "Menghubungkan UMKM dengan mahasiswa terlatih sebagai mentor.",
                "Meningkatkan literasi digital melalui micro-learning bersertifikat.",
                "Memfasilitasi akses ke pasar digital yang lebih luas."
              ].map((misi, i) => (
                <li key={i} className="flex gap-3 text-sm font-bold text-gray-600 dark:text-gray-400">
                  <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                  {misi}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Narrative Story & Hybrid Model Explanation */}
      <StorySection />

      {/* Core Values Section */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white">Nilai Inti Growesia</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Prinsip yang memandu setiap inovasi dan interaksi kami.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard 
              icon={<Award />} 
              title="Integritas" 
              desc="Kejujuran dan transparansi dalam setiap data dan bimbingan." 
              color="blue"
            />
            <ValueCard 
              icon={<Users />} 
              title="Kolaborasi" 
              desc="Sinergi antara akademisi dan praktisi UMKM." 
              color="orange"
            />
            <ValueCard 
              icon={<Cpu />} 
              title="Inovasi" 
              desc="AI yang tepat guna untuk memecahkan masalah nyata." 
              color="indigo"
            />
            <ValueCard 
              icon={<Rocket />} 
              title="Akselerasi" 
              desc="Kecepatan dalam beradaptasi dengan tren pasar digital." 
              color="cyan"
            />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <TeamGrid />

      {/* CTA Footer */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <CTABox 
            title="Mulai Transformasi Digital" 
            desc="Daftarkan bisnis Anda dan dapatkan bantuan AI serta mentor pribadi." 
            btnText="Daftar UMKM" 
            primary 
            icon={<Rocket size={24} />}
          />
          <CTABox 
            title="Gabung Jadi Mitra Kampus" 
            desc="Jadilah bagian dari perubahan. Bantu UMKM tumbuh sambil mengasah keahlian Anda." 
            btnText="Daftar Mahasiswa" 
            icon={<GraduationCap size={24} />}
          />
        </div>
      </section>
    </div>
  );
};

const ValueCard = ({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) => {
  const colors: Record<string, string> = {
    blue: "bg-blue-600",
    orange: "bg-orange-500",
    indigo: "bg-indigo-600",
    cyan: "bg-cyan-500"
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-[2.5rem] bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm"
    >
      <div className={`w-12 h-12 ${colors[color]} rounded-xl flex items-center justify-center text-white mb-6 shadow-lg`}>
        {/* Fix: Cast icon to React.ReactElement<any> to allow 'size' prop in cloneElement */}
        {React.cloneElement(icon as React.ReactElement<any>, { size: 24 })}
      </div>
      <h4 className="text-xl font-black text-gray-900 dark:text-white mb-2">{title}</h4>
      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">{desc}</p>
    </motion.div>
  );
};

const CTABox = ({ title, desc, btnText, primary, icon }: any) => (
  <div className={`p-10 rounded-[2.5rem] border flex flex-col justify-between items-start space-y-6 ${
    primary 
      ? 'bg-blue-600 text-white border-blue-500 shadow-2xl shadow-blue-600/20' 
      : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 shadow-sm'
  }`}>
    <div className={`p-4 rounded-2xl ${primary ? 'bg-white/10' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'}`}>
      {icon}
    </div>
    <div className="space-y-2">
      <h3 className="text-2xl font-black">{title}</h3>
      <p className={`text-sm ${primary ? 'text-blue-100' : 'text-gray-500'}`}>{desc}</p>
    </div>
    <button className={`w-full py-4 rounded-2xl font-black text-sm transition-all hover:-translate-y-1 ${
      primary 
        ? 'bg-white text-blue-600' 
        : 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
    }`}>
      {btnText}
    </button>
  </div>
);

export default AboutPage;