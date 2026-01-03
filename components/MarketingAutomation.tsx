
import React, { useState } from 'react';
import { generateMarketingCopy } from '../services/gemini';
import { Sparkles, Copy, MessageCircle, Mail } from 'lucide-react';
import { Language } from '../translations';

interface MarketingAutomationProps {
  lang: Language;
}

const MarketingAutomation: React.FC<MarketingAutomationProps> = ({ lang }) => {
  const [product, setProduct] = useState('');
  const [promoType, setPromoType] = useState('Diskon Akhir Pekan');
  const [generatedCopy, setGeneratedCopy] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!product) return;
    setLoading(true);
    try {
      const copy = await generateMarketingCopy(product, promoType);
      setGeneratedCopy(copy);
    } catch (error) {
      alert(lang === 'id' ? 'Gagal membuat copy marketing.' : 'Failed to create marketing copy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          {lang === 'id' ? 'Promosi Otomatis AI' : 'AI Automated Promotion'}
        </h3>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {lang === 'id' ? 'Apa yang ingin dipromosikan?' : 'What do you want to promote?'}
              </label>
              <input 
                type="text" 
                placeholder={lang === 'id' ? "Contoh: Menu Baru Seblak Iga" : "Ex: New Menu Item"}
                className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {lang === 'id' ? 'Tujuan Promosi' : 'Promotion Goal'}
              </label>
              <select 
                className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all cursor-pointer"
                value={promoType}
                onChange={(e) => setPromoType(e.target.value)}
              >
                <option>{lang === 'id' ? 'Diskon Akhir Pekan' : 'Weekend Discount'}</option>
                <option>{lang === 'id' ? 'Beli 1 Gratis 1' : 'Buy 1 Get 1'}</option>
                <option>Flash Sale</option>
                <option>{lang === 'id' ? 'Peluncuran Produk Baru' : 'New Product Launch'}</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full md:w-auto px-8 py-3 bg-orange-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 disabled:opacity-50"
          >
            {loading ? (lang === 'id' ? 'Merangkai Kata...' : 'Writing...') : (
              <>
                <Sparkles size={18} />
                {lang === 'id' ? 'Buat Pesan Promo AI' : 'Generate AI Promo Copy'}
              </>
            )}
          </button>
        </div>
      </div>

      {generatedCopy && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 animate-in fade-in duration-500">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-900 dark:text-white">
              {lang === 'id' ? 'Pesan Siap Blast' : 'Ready to Send'}
            </h4>
            <button 
              onClick={() => { navigator.clipboard.writeText(generatedCopy); alert(lang === 'id' ? 'Disalin!' : 'Copied!'); }}
              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition"
            >
              <Copy size={20} />
            </button>
          </div>
          
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed italic">
            {generatedCopy}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <button className="py-3 bg-[#25D366] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg shadow-green-500/20">
              <MessageCircle size={20} />
              WhatsApp
            </button>
            <button className="py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
              <Mail size={20} />
              Email
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingAutomation;
