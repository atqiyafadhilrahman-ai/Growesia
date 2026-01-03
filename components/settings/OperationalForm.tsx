
import React, { useState } from 'react';
import { Clock, MapPin, Copy, Save, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export const OperationalForm = () => {
  const [address, setAddress] = useState("Jl. Merdeka No. 123, Bandung, Jawa Barat");
  const [mapsUrl, setMapsUrl] = useState("https://maps.google.com/...");
  const [hours, setHours] = useState(DAYS.map(day => ({
    day,
    isOpen: day !== "Minggu",
    openTime: "09:00",
    closeTime: "21:00"
  })));

  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toggleDay = (idx: number) => {
    const newHours = [...hours];
    newHours[idx].isOpen = !newHours[idx].isOpen;
    setHours(newHours);
  };

  const updateTime = (idx: number, field: 'openTime' | 'closeTime', val: string) => {
    const newHours = [...hours];
    newHours[idx][field] = val;
    setHours(newHours);
  };

  const copyToAll = () => {
    const monday = hours[0];
    setHours(hours.map(h => ({ ...monday, day: h.day })));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSaving(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Location Card */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
            <MapPin size={20} />
          </div>
          <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Lokasi Bisnis</h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Alamat Lengkap</label>
            <textarea 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
              placeholder="Tuliskan alamat lengkap untuk muncul di website..."
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Link Google Maps (Embed)</label>
            <input 
              value={mapsUrl}
              onChange={(e) => setMapsUrl(e.target.value)}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://maps.google.com/..."
            />
          </div>
        </div>
      </div>

      {/* Opening Hours Card */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
              <Clock size={20} />
            </div>
            <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Jam Operasional</h3>
          </div>
          <button 
            onClick={copyToAll}
            className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-blue-100 transition flex items-center gap-2"
          >
            <Copy size={14} /> Samakan Semua Hari
          </button>
        </div>

        <div className="space-y-4">
          {hours.map((h, idx) => (
            <div key={h.day} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-transparent hover:border-gray-100 dark:hover:border-slate-700 transition">
              <div className="flex items-center gap-4 min-w-[120px]">
                <button 
                  onClick={() => toggleDay(idx)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors ${h.isOpen ? 'bg-blue-600' : 'bg-gray-300 dark:bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${h.isOpen ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
                <span className="font-bold text-gray-900 dark:text-white">{h.day}</span>
              </div>

              {h.isOpen ? (
                <div className="flex items-center gap-2">
                  <input 
                    type="time" 
                    value={h.openTime} 
                    onChange={(e) => updateTime(idx, 'openTime', e.target.value)}
                    className="p-2 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold outline-none border border-gray-100 dark:border-slate-700"
                  />
                  <span className="text-gray-400 font-bold">-</span>
                  <input 
                    type="time" 
                    value={h.closeTime} 
                    onChange={(e) => updateTime(idx, 'closeTime', e.target.value)}
                    className="p-2 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold outline-none border border-gray-100 dark:border-slate-700"
                  />
                </div>
              ) : (
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">Tutup</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 flex items-center gap-3 hover:bg-blue-700 transition"
        >
          {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          Simpan Operasional
        </button>
      </div>

      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 animate-in zoom-in-95">
          <CheckCircle size={20} /> Data operasional diperbarui!
        </div>
      )}
    </div>
  );
};
