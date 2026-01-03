
"use client";

import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { translations } from '../../translations';
import { UserRole } from '../../types';
import { Sun, Moon, Languages, ChevronDown } from 'lucide-react';
import Logo from '../Logo';
import { MagneticButton } from '../ui/MagneticButton';

export const Navbar = () => {
  const { lang, setLang, theme, toggleTheme, setView, login } = useStore();
  const t = translations[lang];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 px-6 transition-all duration-300 flex justify-between items-center pointer-events-none ${
      scrolled 
        ? 'py-4 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.1)]' 
        : 'py-6 bg-transparent border-b border-transparent'
    }`}>
      <div className="pointer-events-auto flex items-center gap-8">
        <button onClick={() => setView('landing')} className="hover:opacity-80 transition-opacity">
          <Logo size="md" className="brightness-150" />
        </button>
        
        <div className="hidden md:flex gap-6 text-sm font-bold text-slate-400">
          <button onClick={() => setView('about')} className="hover:text-cyan-400 transition-colors">{t.nav.about}</button>
          <button onClick={() => setView('help')} className="hover:text-cyan-400 transition-colors">{t.nav.help}</button>
        </div>
      </div>

      <div className="flex items-center gap-4 pointer-events-auto">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {/* Language */}
        <div className="relative group">
          <button className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase">
            <Languages size={14} /> {lang}
          </button>
          <div className="absolute right-0 mt-2 w-32 bg-slate-900 border border-white/10 rounded-xl shadow-2xl hidden group-hover:block overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setLang('id')} className="w-full text-left px-4 py-2.5 text-xs text-white hover:bg-white/10">ID - Indonesia</button>
            <button onClick={() => setLang('en')} className="w-full text-left px-4 py-2.5 text-xs text-white hover:bg-white/10">EN - English</button>
          </div>
        </div>

        <button 
          onClick={() => login(UserRole.MSME)}
          className="hidden sm:block px-6 py-2 text-white font-bold hover:text-cyan-400 transition"
        >
          {t.nav.msme}
        </button>
        
        <MagneticButton strength={20}>
          <button 
            onClick={() => login(UserRole.STUDENT)}
            className="px-6 py-2 bg-white text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-colors shadow-lg"
          >
            {t.nav.student}
          </button>
        </MagneticButton>
      </div>
    </nav>
  );
};
