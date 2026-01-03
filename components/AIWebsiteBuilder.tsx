
import React, { useState, useEffect } from 'react';
import { generateWebsiteTemplate } from '../services/gemini';
import { WebsiteContent } from '../types';
import { motion, AnimatePresence, Variants } from 'framer-motion';
// Added CheckCircle2 to the imports from lucide-react to fix missing component error
import { Globe, Sparkles, CheckCircle, CheckCircle2, Smartphone, Monitor, Palette, Layout, Type as FontIcon, Loader2, Edit3, Wand2 } from 'lucide-react';
import { Language, translations } from '../translations';

interface AIWebsiteBuilderProps {
  lang: Language;
}

type TemplateId = 'modern' | 'elegant' | 'playful';

/**
 * High-fidelity typing effect for the loading sequence.
 * Uses spring physics for a more natural feel.
 */
const TypingText = ({ text }: { text: string }) => {
  const characters = Array.from(text);
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.02, delayChildren: 0.04 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 10,
      filter: 'blur(4px)',
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.p
      variants={container}
      initial="hidden"
      animate="visible"
      className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] flex flex-wrap justify-center gap-x-1 min-h-[1.5rem]"
    >
      {characters.map((char, index) => (
        <motion.span key={index} variants={child}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.p>
  );
};

const AIWebsiteBuilder: React.FC<AIWebsiteBuilderProps> = ({ lang }) => {
  const t = translations[lang];
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Kuliner',
    vibe: 'Modern & Minimalis',
    themeColor: '#1E40AF' 
  });
  const [website, setWebsite] = useState<WebsiteContent | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [templateId, setTemplateId] = useState<TemplateId>('modern');

  const loadingTexts = [
    lang === 'id' ? 'Menganalisis Industri UMKM...' : 'Analyzing MSME Industry...',
    lang === 'id' ? 'Menyusun Copywriting Persuasif...' : 'Drafting Persuasive Copy...',
    lang === 'id' ? 'Mengatur Tata Letak Visual...' : 'Orchestrating Visual Layout...',
    lang === 'id' ? 'Finalisasi Desain Magis...' : 'Finalizing Magic Design...'
  ];

  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingTexts.length);
      }, 2000);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (website && website.themeColor !== formData.themeColor) {
      setFormData(prev => ({ ...prev, themeColor: website.themeColor }));
    }
  }, [website?.themeColor]);

  const handleGenerate = async () => {
    if (!formData.name) return;
    setLoading(true);
    setWebsite(null);
    try {
      // Parallel execution: fetch AI data while showing the "Magic Moment" sequence
      const aiTask = generateWebsiteTemplate(formData.name, formData.type, formData.vibe);
      const animationWait = new Promise(r => setTimeout(r, 6000)); 
      
      const [result] = await Promise.all([aiTask, animationWait]);
      setWebsite(result);
    } catch (error) {
      console.error(error);
      alert(lang === 'id' ? 'Gagal menghasilkan website.' : 'Failed to generate website.');
    } finally {
      setLoading(false);
    }
  };

  const updateWebsiteField = (field: keyof WebsiteContent, value: any) => {
    if (!website) return;
    setWebsite({ ...website, [field]: value });
  };

  const updateServiceItem = (index: number, value: string) => {
    if (!website) return;
    const newServices = [...website.services];
    newServices[index] = value;
    updateWebsiteField('services', newServices);
  };

  const editableStyles = "hover:bg-blue-500/10 cursor-text transition-colors rounded px-1 -mx-1 outline-none focus:ring-2 focus:ring-blue-400 focus:bg-transparent";

  const templates: { id: TemplateId; label: string; icon: React.ReactNode }[] = [
    { id: 'modern', label: lang === 'id' ? 'Modern' : 'Modern', icon: <Layout size={16} /> },
    { id: 'elegant', label: lang === 'id' ? 'Elegan' : 'Elegant', icon: <FontIcon size={16} /> },
    { id: 'playful', label: lang === 'id' ? 'Ceria' : 'Playful', icon: <Sparkles size={16} /> },
  ];

  const renderTemplate = () => {
    if (!website) return null;
    const commonStyles = { primaryColor: website.themeColor };

    const Wrapper = ({ children }: { children: React.ReactNode }) => (
      <motion.div 
        initial={{ opacity: 0, y: 60, scale: 0.98, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-full relative group/editor"
      >
        <div className="absolute top-4 right-4 z-50 opacity-0 group-hover/editor:opacity-100 transition-opacity bg-white/90 backdrop-blur shadow-xl px-4 py-2 rounded-full border border-gray-100 flex items-center gap-2 pointer-events-none scale-90 group-hover/editor:scale-100 transition-all duration-300">
          <Edit3 size={14} className="text-blue-600" />
          <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">{lang === 'id' ? 'Klik Teks Untuk Edit' : 'Click Text To Edit'}</span>
        </div>
        {children}
      </motion.div>
    );

    switch (templateId) {
      case 'elegant':
        return (
          <Wrapper>
            <div className="h-full overflow-y-auto bg-white font-serif">
              <header className="p-12 text-center border-b border-gray-100" style={{ color: commonStyles.primaryColor }}>
                <div 
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('title', e.currentTarget.textContent || '')} 
                  className={`text-sm tracking-[0.4em] uppercase mb-10 ${editableStyles}`}
                >
                  {website.title}
                </div>
                <h1 
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('heroHeadline', e.currentTarget.textContent || '')} 
                  className={`text-4xl md:text-7xl font-light mb-8 leading-tight italic ${editableStyles}`}
                >
                  {website.heroHeadline}
                </h1>
                <p 
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('heroSubheadline', e.currentTarget.textContent || '')} 
                  className={`text-gray-500 max-w-2xl mx-auto italic text-lg ${editableStyles}`}
                >
                  {website.heroSubheadline}
                </p>
              </header>
              <div className="p-12 space-y-24 max-w-4xl mx-auto text-gray-800">
                <section className="text-center">
                  <h2 className="text-[10px] uppercase font-black tracking-[0.3em] text-gray-400 mb-10">{lang === 'id' ? 'Visi & Misi' : 'Vision & Mission'}</h2>
                  <div 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => updateWebsiteField('aboutText', e.currentTarget.textContent || '')} 
                    className={`text-2xl md:text-3xl leading-relaxed font-light ${editableStyles}`}
                  >
                    {website.aboutText}
                  </div>
                </section>
                <section className="pb-20">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {website.services.map((s, idx) => (
                      <div key={idx} className="border-l-2 border-gray-100 pl-10 py-6 hover:border-blue-500 transition-colors">
                        <span className="text-gray-300 text-xs font-black mb-4 block">SEC / 0{idx + 1}</span>
                        <h4 
                          contentEditable 
                          suppressContentEditableWarning 
                          onBlur={(e) => updateServiceItem(idx, e.currentTarget.textContent || '')} 
                          className={`text-2xl font-light text-gray-900 leading-snug ${editableStyles}`}
                        >
                          {s}
                        </h4>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </Wrapper>
        );
      case 'playful':
        return (
          <Wrapper>
            <div className="h-full overflow-y-auto bg-white">
              <div className="p-6 md:p-12">
                <div className="bg-white rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border-[12px]" style={{ borderColor: commonStyles.primaryColor + '10' }}>
                  <div 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => updateWebsiteField('title', e.currentTarget.textContent || '')} 
                    className={`text-2xl font-black mb-8 uppercase tracking-tighter ${editableStyles}`} 
                    style={{ color: commonStyles.primaryColor }}
                  >
                    {website.title}
                  </div>
                  <h1 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => updateWebsiteField('heroHeadline', e.currentTarget.textContent || '')} 
                    className={`text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter ${editableStyles}`}
                  >
                    {website.heroHeadline}
                  </h1>
                  <p 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => updateWebsiteField('heroSubheadline', e.currentTarget.textContent || '')} 
                    className={`text-xl text-gray-600 font-bold mb-14 leading-relaxed ${editableStyles}`}
                  >
                    {website.heroSubheadline}
                  </p>
                  <div className="pt-12 border-t-4 border-dashed border-gray-100">
                    <div 
                      contentEditable 
                      suppressContentEditableWarning 
                      onBlur={(e) => updateWebsiteField('aboutText', e.currentTarget.textContent || '')} 
                      className={`text-gray-700 font-medium text-lg leading-relaxed ${editableStyles}`}
                    >
                      {website.aboutText}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        );
      default: // Modern Template
        return (
          <Wrapper>
            <div className="h-full overflow-y-auto bg-white dark:bg-white text-gray-900">
              <div style={{ backgroundColor: website.themeColor }} className="text-white p-12 md:p-20 relative overflow-hidden">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('title', e.currentTarget.textContent || '')} 
                  className={`text-xl md:text-2xl font-black mb-6 uppercase tracking-widest ${editableStyles}`}
                >
                  {website.title}
                </motion.div>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('heroHeadline', e.currentTarget.textContent || '')} 
                  className={`text-4xl md:text-7xl font-black mb-8 leading-tight tracking-tight ${editableStyles}`}
                >
                  {website.heroHeadline}
                </motion.div>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => updateWebsiteField('heroSubheadline', e.currentTarget.textContent || '')} 
                  className={`text-lg md:text-2xl opacity-90 font-medium max-w-3xl ${editableStyles}`}
                >
                  {website.heroSubheadline}
                </motion.div>
              </div>
              <div className="p-12 md:p-20 space-y-20">
                <section>
                   <h3 className="text-3xl font-black mb-10 flex items-center gap-4 tracking-tighter">
                     <div className="w-2.5 h-10 bg-blue-600 rounded-full"></div>
                     {lang === 'id' ? 'Tentang Kami' : 'About Us'}
                   </h3>
                   <div 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => updateWebsiteField('aboutText', e.currentTarget.textContent || '')} 
                    className={`leading-relaxed text-xl text-gray-700 font-medium ${editableStyles}`}
                   >
                     {website.aboutText}
                   </div>
                </section>
                <section className="pb-20">
                  <h3 className="text-3xl font-black mb-10 flex items-center gap-4 tracking-tighter">
                    <div className="w-2.5 h-10 bg-orange-500 rounded-full"></div>
                    {lang === 'id' ? 'Layanan Kami' : 'Our Services'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {website.services.map((s, idx) => (
                      <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-4 group hover:bg-white hover:shadow-xl transition-all duration-300"
                      >
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                          <CheckCircle size={20} />
                        </div>
                        <span 
                          contentEditable 
                          suppressContentEditableWarning 
                          onBlur={(e) => updateServiceItem(idx, e.currentTarget.textContent || '')} 
                          className={`flex-1 font-bold text-gray-900 ${editableStyles}`}
                        >
                          {s}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </Wrapper>
        );
    }
  };

  /**
   * Advanced shimmer loader that mimics the visual structure
   * of the actual generated website.
   */
  const SkeletonLoader = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
    >
      {/* MIMIC HERO SECTION */}
      <div className="relative h-80 w-full bg-gray-50 dark:bg-slate-950 overflow-hidden">
        <motion.div 
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent skew-x-12"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center px-12 space-y-6">
           <div className="h-4 w-40 bg-gray-200 dark:bg-white/5 rounded-full animate-pulse" />
           <div className="h-14 w-full max-w-xl bg-gray-200 dark:bg-white/10 rounded-3xl animate-pulse" />
           <div className="h-4 w-80 bg-gray-200 dark:bg-white/5 rounded-full animate-pulse" />
           <div className="h-12 w-44 bg-blue-600/20 dark:bg-blue-600/10 rounded-full mt-4" />
        </div>
      </div>

      <div className="flex-1 p-12 space-y-16">
        {/* MIMIC ABOUT SECTION */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-10 w-2.5 bg-blue-500/50 rounded-full"></div>
            <div className="h-10 w-52 bg-gray-100 dark:bg-white/5 rounded-2xl overflow-hidden relative">
              <motion.div 
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-4 w-full bg-gray-100 dark:bg-slate-800 rounded-full" />
            <div className="h-4 w-11/12 bg-gray-100 dark:bg-slate-800 rounded-full" />
            <div className="h-4 w-3/4 bg-gray-100 dark:bg-slate-800 rounded-full" />
          </div>
        </div>

        {/* MIMIC GRID SECTION */}
        <div className="grid grid-cols-2 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="p-6 bg-gray-50 dark:bg-slate-800/30 rounded-3xl border border-gray-100 dark:border-white/5 flex items-center gap-4">
               <div className="h-12 w-12 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse"></div>
               <div className="flex-1 h-4 bg-gray-200 dark:bg-slate-700 rounded-full" />
            </div>
          ))}
        </div>

        {/* FLOATING MAGICAL LOADER */}
        <div className="flex flex-col items-center justify-center py-10 mt-auto">
           <AnimatePresence mode="wait">
             <motion.div 
              key={loadingStep}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 1.1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="flex flex-col items-center gap-6"
             >
                <div className="relative">
                  <Wand2 className="text-blue-500" size={48} />
                  <motion.div 
                    animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3], filter: ['blur(10px)', 'blur(30px)', 'blur(10px)'] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="absolute -inset-4 bg-blue-400 rounded-full"
                  />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-1 border-2 border-dashed border-blue-500/30 rounded-full"
                  />
                </div>
                <TypingText text={loadingTexts[loadingStep]} />
             </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-12 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* SIDEBAR CONTROLS */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-slate-800 space-y-8 h-fit sticky top-24">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl">
                <Sparkles size={24} />
              </div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter">
                {lang === 'id' ? 'Pembuat Website AI' : 'AI Website Builder'}
              </h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  {lang === 'id' ? 'Identitas Bisnis' : 'Business Identity'}
                </label>
                <input 
                  type="text" 
                  placeholder={lang === 'id' ? "Contoh: Warung Seblak Kang Dadang" : "Ex: Dadang's Spicy Noodles"}
                  className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none transition-all dark:text-white font-bold"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <AnimatePresence>
                {website && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }} 
                    animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 pt-4 border-t border-gray-50 dark:border-slate-800 overflow-hidden"
                  >
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                      {lang === 'id' ? 'Gaya Visual (Template)' : 'Visual Style (Template)'}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {templates.map((t) => (
                        <motion.button
                          key={t.id}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setTemplateId(t.id)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 ${
                            templateId === t.id 
                              ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 shadow-lg shadow-blue-500/10' 
                              : 'border-gray-100 dark:border-slate-800 text-gray-400 hover:border-gray-200 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                          }`}
                        >
                          {t.icon}
                          <span className="text-[9px] font-black uppercase tracking-tighter">{t.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Palette size={14} className="text-blue-500" />
                  {lang === 'id' ? 'Palet Warna Merek' : 'Brand Color Palette'}
                </label>
                <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                  <div className="relative">
                    <input 
                      type="color" 
                      value={formData.themeColor} 
                      onChange={(e) => setFormData({...formData, themeColor: e.target.value})}
                      className="w-12 h-12 rounded-xl border-none cursor-pointer bg-transparent p-0 overflow-hidden"
                    />
                    <div className="absolute inset-0 rounded-xl pointer-events-none ring-1 ring-inset ring-black/10 shadow-inner" />
                  </div>
                  <input 
                    type="text"
                    value={formData.themeColor}
                    onChange={(e) => setFormData({...formData, themeColor: e.target.value})}
                    className="flex-1 bg-transparent border-none outline-none dark:text-white font-mono text-sm font-black uppercase"
                  />
                </div>
              </div>
            </div>

            {/* MORPHING GENERATE BUTTON */}
            <div className="pt-6">
              <motion.button 
                layout
                onClick={handleGenerate}
                disabled={loading || !formData.name}
                className={`w-full relative overflow-hidden py-5 font-black rounded-2xl transition-all duration-500 flex items-center justify-center gap-3 shadow-xl ${
                  loading 
                    ? 'bg-blue-50 dark:bg-slate-800 text-blue-600 border-2 border-blue-500/20' 
                    : !formData.name 
                      ? 'bg-gray-100 text-gray-400 grayscale cursor-not-allowed border-none'
                      : 'bg-blue-600 text-white shadow-blue-500/30 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.div 
                      key="loading-btn" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3"
                    >
                      <Loader2 size={20} className="animate-spin" />
                      <span className="text-xs uppercase tracking-[0.2em]">{lang === 'id' ? 'Sihir Sedang Berjalan...' : 'Magic in Progress...'}</span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="idle-btn" 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center justify-center gap-3"
                    >
                      <Wand2 size={20} />
                      <span className="uppercase tracking-widest text-sm">{lang === 'id' ? 'Generate Website' : 'Generate Website'}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            <AnimatePresence>
              {website && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="pt-6 border-t border-gray-50 dark:border-slate-800"
                >
                  <button className="w-full py-4 bg-green-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-green-500/20 hover:bg-green-700 transition active:scale-95 flex items-center justify-center gap-2">
                    <CheckCircle2 size={18} />
                    {lang === 'id' ? 'Publikasikan Sekarang' : 'Publish Now'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* PREVIEW PANEL */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
               <h4 className="font-black text-gray-900 dark:text-white uppercase text-[10px] tracking-widest">
                {lang === 'id' ? 'Editor Pratinjau Langsung' : 'Live Preview Editor'}
              </h4>
            </div>
            <div className="flex gap-2 p-1 bg-gray-50 dark:bg-slate-800 rounded-xl">
              <button 
                onClick={() => setViewMode('desktop')}
                className={`p-2.5 rounded-lg transition-all ${viewMode === 'desktop' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                <Monitor size={18} />
              </button>
              <button 
                onClick={() => setViewMode('mobile')}
                className={`p-2.5 rounded-lg transition-all ${viewMode === 'mobile' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                <Smartphone size={18} />
              </button>
            </div>
          </div>

          <motion.div 
            layout
            className={`mx-auto bg-gray-50 dark:bg-slate-950 rounded-[3rem] overflow-hidden border border-gray-200 dark:border-slate-800 shadow-2xl transition-all duration-1000 ease-[0.16, 1, 0.3, 1] flex flex-col ${
              viewMode === 'mobile' ? 'max-w-[375px] h-[750px] border-[12px] border-slate-900' : 'w-full h-[750px]'
            }`}
          >
            {/* Device Frame Simulation for Desktop in Mobile View */}
            {viewMode === 'mobile' && (
              <div className="h-8 bg-slate-900 w-full flex items-center justify-between px-8 text-white/50 text-[8px] font-bold">
                <span>9:41</span>
                <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                   <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-hidden relative">
              <AnimatePresence mode="wait">
                {loading ? (
                  <SkeletonLoader key="loading-skeleton" />
                ) : !website ? (
                  <motion.div 
                    key="empty-state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 p-12 text-center"
                  >
                    <div className="w-24 h-24 rounded-[2rem] bg-gray-100 dark:bg-slate-900 flex items-center justify-center mb-6">
                      <Globe size={48} className="opacity-20" />
                    </div>
                    <p className="font-black text-xs uppercase tracking-widest max-w-[240px] leading-relaxed">
                      {lang === 'id' 
                        ? 'Identifikasi bisnis Anda untuk meluncurkan website impian dalam hitungan detik.' 
                        : 'Identify your business to launch your dream website in seconds.'}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="content-preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full"
                  >
                    {renderTemplate()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AIWebsiteBuilder;
