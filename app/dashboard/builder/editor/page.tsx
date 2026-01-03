
import React, { useState, useEffect } from 'react';
import { WebsiteConfig } from '../../../../types/website';
import { generateWebsiteAI } from '../../../../lib/ai-generator-mock';
import { WebsiteRenderer } from '../../../../components/builder/WebsiteRenderer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Smartphone, 
  Monitor, 
  ChevronLeft, 
  Save, 
  Palette, 
  Layout, 
  Type as FontIcon,
  Loader2,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';

const EditorPage = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [config, setConfig] = useState<WebsiteConfig | null>(null);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  const genSteps = [
    "Menganalisis profil bisnis Anda...",
    "Merancang skema warna yang menarik...",
    "Menyusun kata-kata sakti pemasaran...",
    "Finalisasi tampilan website..."
  ];

  const handleStartGeneration = async () => {
    setIsGenerating(true);
    setGenStep(0);
    
    // Animate steps
    const interval = setInterval(() => {
      setGenStep(prev => (prev + 1) % genSteps.length);
    }, 1000);

    try {
      const newConfig = await generateWebsiteAI(
        "Warung Seblak Kang Dadang", 
        "Kuliner", 
        "Friendly", 
        "Seblak Iga paling mantap di Bandung sejak 2015"
      );
      setConfig(newConfig);
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  const updateSection = (id: string, content: any) => {
    if (!config) return;
    const newSections = config.sections.map(s => s.id === id ? { ...s, content: { ...s.content, ...content } } : s);
    setConfig({ ...config, sections: newSections });
  };

  const toggleVisibility = (id: string) => {
    if (!config) return;
    const newSections = config.sections.map(s => s.id === id ? { ...s, isVisible: !s.isVisible } : s);
    setConfig({ ...config, sections: newSections });
  };

  return (
    <div className="fixed inset-0 bg-gray-50 flex flex-col overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={20} /></button>
          <h1 className="font-bold text-gray-900">AI Website Editor</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-gray-100 p-1 rounded-xl flex">
            <button 
              onClick={() => setViewMode('mobile')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
            >
              <Smartphone size={18} />
            </button>
            <button 
              onClick={() => setViewMode('desktop')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
            >
              <Monitor size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
            <Save size={18} />
            <span>Simpan</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          {!config ? (
            <div className="p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                <Sparkles size={32} />
              </div>
              <h3 className="font-bold text-lg">Siap Membuat Website?</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Tekan tombol di bawah untuk membiarkan AI kami menyusun landing page otomatis untuk bisnis Anda.
              </p>
              <button 
                onClick={handleStartGeneration}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 hover:bg-blue-700"
              >
                <Sparkles size={18} />
                Generate Website
              </button>
            </div>
          ) : (
            <div className="p-6 space-y-8">
              {/* Theme Section */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Palette size={14} /> Global Theme
                </h4>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={config.theme.primaryColor}
                    onChange={(e) => setConfig({ ...config, theme: { ...config.theme, primaryColor: e.target.value } })}
                    className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <div className="flex-1 text-sm font-medium">Primary Brand Color</div>
                </div>
              </section>

              {/* Sections List */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Layout size={14} /> Konten Website
                </h4>
                <div className="space-y-2">
                  {config.sections.map((section) => (
                    <div 
                      key={section.id} 
                      className={`group p-3 rounded-xl border transition-all cursor-pointer ${
                        activeSectionId === section.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:bg-gray-50'
                      }`}
                      onClick={() => setActiveSectionId(section.id)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold capitalize">{section.type}</span>
                        <div className="flex items-center gap-2">
                           <button 
                            onClick={(e) => { e.stopPropagation(); toggleVisibility(section.id); }}
                            className="p-1 hover:bg-white rounded text-gray-400"
                           >
                            {section.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
                           </button>
                        </div>
                      </div>
                      
                      {activeSectionId === section.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} 
                          animate={{ height: 'auto', opacity: 1 }}
                          className="mt-3 space-y-3 pt-3 border-t border-blue-100"
                        >
                           {section.type === 'hero' && (
                             <div className="space-y-2">
                               <label className="text-[10px] font-bold text-gray-400 uppercase">Headline</label>
                               <input 
                                 className="w-full p-2 text-xs border rounded bg-white"
                                 value={section.content.headline}
                                 onChange={(e) => updateSection(section.id, { headline: e.target.value })}
                               />
                             </div>
                           )}
                           {/* Add more inputs for other section types as needed */}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </aside>

        {/* Preview Panel */}
        <main className="flex-1 bg-gray-100 p-8 flex justify-center items-start overflow-y-auto">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="w-full max-w-md bg-white rounded-[2.5rem] p-12 text-center shadow-2xl border border-blue-100"
              >
                <div className="mb-8 relative">
                   <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                   <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Growesia AI Beraksi</h3>
                <p className="text-gray-500 font-medium animate-pulse">{genSteps[genStep]}</p>
              </motion.div>
            ) : !config ? (
              <div className="text-center space-y-4 opacity-30 mt-32">
                 <Monitor size={120} className="mx-auto" />
                 <p className="text-2xl font-bold">Layar Pratinjau</p>
              </div>
            ) : (
              <motion.div 
                key="preview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white shadow-2xl transition-all duration-500 origin-top overflow-hidden relative ${
                  viewMode === 'mobile' 
                    ? 'w-[375px] h-[667px] rounded-[3rem] border-[12px] border-gray-900' 
                    : 'w-full max-w-5xl h-auto rounded-3xl'
                }`}
              >
                {/* Mobile Status Bar Simulation */}
                {viewMode === 'mobile' && (
                  <div className="absolute top-0 left-0 w-full h-8 bg-gray-900 flex justify-between px-8 items-center text-white text-[10px] z-50">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                      <div className="w-3 h-3 rounded-full bg-white/20"></div>
                    </div>
                  </div>
                )}
                
                <div className={`w-full h-full overflow-y-auto ${viewMode === 'mobile' ? 'pt-8' : ''}`}>
                  <WebsiteRenderer config={config} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default EditorPage;
