
import React, { useState } from 'react';
import MobilePreview from './MobilePreview';
import { 
  MessageSquare, 
  Mail, 
  Users, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Calendar,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CampaignWizard = () => {
  const [step, setStep] = useState(1);
  const [channel, setChannel] = useState<'wa' | 'email'>('wa');
  const [audience, setAudience] = useState('all');
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('ramah');
  const [generating, setGenerating] = useState(false);
  const [variations, setVariations] = useState<string[]>([]);
  const [selectedText, setSelectedText] = useState('');
  const [schedule, setSchedule] = useState('');

  const handleGenerateAI = async () => {
    if (!prompt) return;
    setGenerating(true);
    // Simulate AI Latency
    await new Promise(r => setTimeout(r, 2000));
    
    const results = [
      `🔥 PROMO SPESIAL! Dapatkan diskon 50% untuk ${prompt}. Buruan serbu sekarang sebelum kehabisan stok hari ini juga! Klik link: bit.ly/promo-growesia`,
      `Halo Kak! Udah lama gak mampir ke toko? Kebetulan hari ini kami ada penawaran khusus buat Kakak yaitu diskon 50% untuk ${prompt}. Yuk cek sekarang! 😊`,
      `Pemberitahuan: Stok ${prompt} kami hampir habis! Khusus hari ini kami berikan harga spesial diskon 50% untuk menghabiskan stok. Jangan sampai nyesel ya Kak!`
    ];
    setVariations(results);
    setGenerating(false);
  };

  const handleSend = () => {
    console.log("Submitting Campaign:", {
      channel,
      audience,
      content: selectedText,
      scheduled_at: schedule
    });
    alert("🚀 Kampanye berhasil dijadwalkan!");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Wizard Form */}
      <div className="lg:col-span-7 space-y-8">
        
        {/* Step Progress Bar */}
        <div className="flex items-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                step >= s ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-400'
              }`}>
                {s}
              </div>
              {s < 3 && <div className={`flex-1 h-1 rounded-full ${step > s ? 'bg-blue-600' : 'bg-gray-100 dark:bg-slate-800'}`} />}
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Saluran & Audiens</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Pilih kemana dan kepada siapa pesan ini akan dikirim.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <ChannelCard 
                  active={channel === 'wa'} 
                  onClick={() => setChannel('wa')}
                  icon={<MessageSquare size={24} />}
                  label="WhatsApp"
                  sub="Prioritas (98% Open Rate)"
                  color="border-[#25D366] text-[#25D366] bg-[#25D366]/5"
                />
                <ChannelCard 
                  active={channel === 'email'} 
                  onClick={() => setChannel('email')}
                  icon={<Mail size={24} />}
                  label="Email"
                  sub="Profesional & Buletin"
                  color="border-blue-600 text-blue-600 bg-blue-600/5"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Target Audiens</label>
                <select 
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                >
                  <option value="all">Semua Pelanggan (150)</option>
                  <option value="new">Pelanggan Baru (24)</option>
                  <option value="loyal">Pelanggan Setia (45)</option>
                  <option value="inactive">Tidak Aktif > 30 Hari (12)</option>
                </select>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Generate Konten AI</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Biarkan AI kami menulis kata-kata sakti untuk Anda.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Apa yang ingin dipromosikan?</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Contoh: Diskon 50% khusus hari ini buat habisin stok Seblak Iga"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white h-32"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Nada Bicara</label>
                    <select 
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    >
                      <option value="ramah">Ramah & Menyapa</option>
                      <option value="urgent">Mendesak / Urgent</option>
                      <option value="lucu">Lucu & Humoris</option>
                      <option value="formal">Formal & Profesional</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGenerateAI}
                      disabled={generating || !prompt}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50"
                    >
                      {generating ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                      <span>Generate AI</span>
                    </motion.button>
                  </div>
                </div>
              </div>

              {variations.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pilih Variasi Terbaik:</p>
                  <div className="space-y-3">
                    {variations.map((v, i) => (
                      <button 
                        key={i}
                        onClick={() => setSelectedText(v)}
                        className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                          selectedText === v ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-slate-800 hover:border-gray-200'
                        }`}
                      >
                        <p className="text-sm text-gray-700 dark:text-gray-300 italic">"{v}"</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
               <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Finalisasi & Jadwal</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Tinjau kembali isi pesan dan tentukan waktu kirim.</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Edit Pesan Final</label>
                <textarea 
                  value={selectedText}
                  onChange={(e) => setSelectedText(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white h-48"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                  <Calendar size={18} className="text-blue-500" />
                  Jadwalkan Pengiriman
                </label>
                <input 
                  type="datetime-local"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wizard Controls */}
        <div className="flex justify-between pt-8 border-t border-gray-100 dark:border-slate-800">
          <button 
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 px-6 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition disabled:opacity-0"
          >
            <ChevronLeft size={20} />
            Kembali
          </button>

          {step < 3 ? (
            <button 
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition"
            >
              Lanjutkan
              <ChevronRight size={20} />
            </button>
          ) : (
            <button 
              onClick={handleSend}
              className="flex items-center gap-2 px-10 py-3 bg-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-500/20 hover:bg-green-700 transition"
            >
              <CheckCircle size={20} />
              Jadwalkan Kampanye
            </button>
          )}
        </div>
      </div>

      {/* Preview Section */}
      <div className="lg:col-span-5 flex justify-center">
        <div className="sticky top-24 h-fit">
          <MobilePreview text={selectedText} channel={channel} />
        </div>
      </div>
    </div>
  );
};

const ChannelCard = ({ active, onClick, icon, label, sub, color }: any) => (
  <button 
    onClick={onClick}
    className={`p-6 rounded-2xl border-2 text-left transition-all ${
      active ? color : 'border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 grayscale'
    }`}
  >
    <div className="mb-4">{icon}</div>
    <p className="font-bold text-gray-900 dark:text-white">{label}</p>
    <p className="text-[10px] opacity-70 font-medium uppercase tracking-wider">{sub}</p>
  </button>
);

export default CampaignWizard;
