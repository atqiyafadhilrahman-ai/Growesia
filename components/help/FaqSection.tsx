
import React, { useState } from 'react';
import { FAQ_DATA } from '../../data/faq';
import { Search, ChevronDown, ChevronUp, Rocket, ShoppingBag, CreditCard, Megaphone, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap: Record<string, any> = {
  Rocket: <Rocket size={20} />,
  ShoppingBag: <ShoppingBag size={20} />,
  CreditCard: <CreditCard size={20} />,
  Megaphone: <Megaphone size={20} />,
};

export const FaqSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const filteredData = FAQ_DATA.map(cat => ({
    ...cat,
    items: cat.items.filter(item => 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  })).filter(cat => cat.items.length > 0);

  const quickChips = ["Lupa Password", "Cairkan Dana", "Edit Website", "Promo WA"];

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-slate-800 space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          <input 
            type="text" 
            placeholder="Ketik masalah Anda (misal: cara ganti nama toko)..."
            className="w-full pl-14 pr-6 py-5 rounded-2xl bg-gray-50 dark:bg-slate-800 border-none outline-none focus:ring-4 focus:ring-blue-500/10 text-lg transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {quickChips.map(chip => (
            <button 
              key={chip}
              onClick={() => setSearchTerm(chip)}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-xs font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-blue-500 hover:text-blue-600 transition"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-12 pb-20">
        {filteredData.length > 0 ? (
          filteredData.map(category => (
            <section key={category.id} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item, idx) => {
                  const id = `${category.id}-${idx}`;
                  const isOpen = openId === id;
                  return (
                    <div key={id} className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
                      <button 
                        onClick={() => setOpenId(isOpen ? null : id)}
                        className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-50 dark:hover:bg-slate-800 transition"
                      >
                        <span className="font-bold text-gray-900 dark:text-white">{item.question}</span>
                        {isOpen ? <ChevronUp size={20} className="text-blue-600" /> : <ChevronDown size={20} className="text-gray-400" />}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 pt-2 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-slate-800">
                               {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          ))
        ) : (
          <div className="py-20 text-center space-y-4">
             <Info size={48} className="mx-auto text-gray-200" />
             <p className="text-gray-500 font-bold">Maaf, kami tidak menemukan jawaban untuk kata kunci tersebut.</p>
             <button onClick={() => setSearchTerm('')} className="text-blue-600 font-bold">Lihat Semua FAQ</button>
          </div>
        )}
      </div>
    </div>
  );
};
