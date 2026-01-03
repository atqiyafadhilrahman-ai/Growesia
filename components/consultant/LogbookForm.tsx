
import React, { useState } from 'react';
import { 
  X, 
  Camera, 
  Send, 
  CheckCircle2, 
  Sparkles,
  MapPin,
  Video,
  MessageSquare,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSIGNED_CLIENTS } from '../../data/student-mock';

interface LogbookFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const LogbookForm: React.FC<LogbookFormProps> = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    clientId: '',
    type: 'Offline',
    focus: [] as string[],
    notes: ''
  });

  const focusAreas = ['Foto Produk', 'Setup QRIS', 'Laporan Keuangan', 'Website', 'Copywriting'];

  const toggleFocus = (area: string) => {
    setFormData(prev => ({
      ...prev,
      focus: prev.focus.includes(area) 
        ? prev.focus.filter(f => f !== area) 
        : [...prev.focus, area]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientId) return;
    
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500)); // Simulate API
    setLoading(false);
    setSuccess(true);
    
    setTimeout(() => {
      onSuccess();
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <AnimatePresence>
        {!success ? (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">📝 Catat Kegiatan</h3>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Pilih Klien</label>
                <select 
                  required
                  className="w-full p-4 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.clientId}
                  onChange={(e) => setFormData({...formData, clientId: e.target.value})}
                >
                  <option value="">Pilih UMKM...</option>
                  {ASSIGNED_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Metode Mentoring</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'Offline', icon: <MapPin size={16} />, label: 'Lokasi' },
                    { id: 'Zoom', icon: <Video size={16} />, label: 'Zoom' },
                    { id: 'WA', icon: <MessageSquare size={16} />, label: 'Chat' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({...formData, type: method.id})}
                      className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all ${
                        formData.type === method.id 
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-600' 
                          : 'border-gray-100 dark:border-slate-800 text-gray-400'
                      }`}
                    >
                      {method.icon}
                      <span className="text-[10px] font-bold">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Topik Utama</label>
                <div className="flex flex-wrap gap-2">
                  {focusAreas.map(area => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleFocus(area)}
                      className={`px-4 py-2 rounded-full text-[10px] font-bold transition-all ${
                        formData.focus.includes(area)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-500'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Catatan & Progress</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Ceritakan apa saja yang dilakukan hari ini..."
                  className="w-full p-4 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-4 flex gap-4">
                <button type="button" className="flex-1 p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center gap-2 text-gray-500 font-bold text-sm">
                  <Camera size={18} /> Bukti Foto
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-[2] p-4 bg-blue-600 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <><Send size={18} /> Simpan Log</>}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[3rem] p-12 text-center shadow-2xl border-4 border-blue-50 dark:border-slate-800"
          >
            <div className="relative mb-8">
               <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1.2 }}
                className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/40"
               >
                  <CheckCircle2 size={48} className="text-white" />
               </motion.div>
               <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-dashed border-green-200 dark:border-green-800 rounded-full"
               />
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Laporan Terkirim!</h3>
            <div className="flex items-center justify-center gap-2 text-orange-500 font-black text-xl italic tracking-tighter">
               <Sparkles size={24} />
               <span>+50 XP</span>
            </div>
            <p className="text-sm text-gray-500 mt-6">Terima kasih atas dedikasi Anda mendampingi UMKM!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
