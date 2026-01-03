
"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface RoleOption {
  id: 'msme' | 'student';
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const ROLES: RoleOption[] = [
  {
    id: 'msme',
    title: "Saya Pemilik Usaha (UMKM)",
    description: "Ingin mendigitalkan bisnis, buat website AI, dan meningkatkan omset.",
    icon: <Store size={32} />,
    color: "blue"
  },
  {
    id: 'student',
    title: "Saya Mahasiswa / Mentor",
    description: "Ingin membantu UMKM tumbuh, mengasah skill, dan mencari sertifikasi.",
    icon: <GraduationCap size={32} />,
    color: "orange"
  }
];

export const RoleSelection = ({ onSelect }: { onSelect: (role: 'msme' | 'student') => void }) => {
  const [selected, setSelected] = useState<'msme' | 'student' | null>(null);

  return (
    <div className="space-y-10 py-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Pilih Peran Anda</h1>
        <p className="text-gray-500 font-medium">Langkah terakhir untuk menyesuaikan dashboard Anda.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {ROLES.map((role) => (
          <motion.button
            key={role.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelected(role.id)}
            className={`p-6 rounded-[2rem] border-4 text-left transition-all relative overflow-hidden group ${
              selected === role.id 
                ? 'border-blue-600 bg-blue-50/50 shadow-2xl' 
                : 'border-gray-100 bg-white hover:border-gray-200'
            }`}
          >
            <div className="flex gap-6 items-start relative z-10">
              <div className={`p-4 rounded-2xl transition-colors ${
                selected === role.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600'
              }`}>
                {role.icon}
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-lg font-black text-gray-900">{role.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{role.description}</p>
              </div>
              {selected === role.id && (
                <div className="p-1 bg-blue-600 text-white rounded-full">
                  <CheckCircle2 size={24} />
                </div>
              )}
            </div>
            
            {/* Background Decorative Icon */}
            <div className={`absolute -right-4 -bottom-4 opacity-5 transition-transform duration-700 ${selected === role.id ? 'scale-125 opacity-10' : ''}`}>
              {role.icon}
            </div>
          </motion.button>
        ))}
      </div>

      <button 
        disabled={!selected}
        onClick={() => selected && onSelect(selected)}
        className="w-full py-5 bg-blue-900 text-white font-black rounded-2xl shadow-2xl flex items-center justify-center gap-3 transition-all hover:bg-black active:scale-[0.98] disabled:opacity-30"
      >
        Lanjutkan Ke Dashboard <ArrowRight size={20} />
      </button>
    </div>
  );
};
