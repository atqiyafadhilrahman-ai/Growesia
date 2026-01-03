
import React, { useState } from 'react';
import { Clock, Users, Copy, Save, Loader2, CheckCircle, Calendar } from 'lucide-react';

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export const StudentAvailabilityForm = () => {
  const [maxClients, setMaxClients] = useState(3);
  const [hours, setHours] = useState(DAYS.map(day => ({
    day,
    isAvailable: !["Sabtu", "Minggu"].includes(day),
    startTime: "16:00",
    endTime: "19:00"
  })));

  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toggleDay = (idx: number) => {
    const newHours = [...hours];
    newHours[idx].isAvailable = !newHours[idx].isAvailable;
    setHours(newHours);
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
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-xl"><Users size={20} /></div>
          <h3 className="text-xl font-black text-gray-900 dark:text-white">Kapasitas Pendampingan</h3>
        </div>
        <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 flex justify-between items-center">
           <div className="space-y-1">
              <p className="font-bold text-gray-900 dark:text-white text-sm">Maksimal UMKM Binaan</p>
              <p className="text-xs text-gray-500">Jumlah toko yang sanggup Anda dampingi secara aktif.</p>
           </div>
           <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-2 rounded-xl shadow-sm">
              <button onClick={() => setMaxClients(Math.max(1, maxClients - 1))} className="w-8 h-8 flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-lg font-bold text-lg">-</button>
              <span className="font-black text-blue-600 min-w-[20px] text-center">{maxClients}</span>
              <button onClick={() => setMaxClients(Math.min(10, maxClients + 1))} className="w-8 h-8 flex items-center justify-center bg-gray-50 dark:bg-slate-800 rounded-lg font-bold text-lg">+</button>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-xl"><Clock size={20} /></div>
            <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Jadwal Mentoring</h3>
          </div>
        </div>

        <div className="space-y-4">
          {hours.map((h, idx) => (
            <div key={h.day} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-transparent hover:border-gray-100 dark:hover:border-slate-700 transition">
              <div className="flex items-center gap-4 min-w-[120px]">
                <button 
                  onClick={() => toggleDay(idx)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors ${h.isAvailable ? 'bg-blue-600' : 'bg-gray-300 dark:bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${h.isAvailable ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
                <span className="font-bold text-gray-900 dark:text-white">{h.day}</span>
              </div>

              {h.isAvailable ? (
                <div className="flex items-center gap-2">
                  <input type="time" value={h.startTime} className="p-2 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold outline-none border border-gray-100 dark:border-slate-700" />
                  <span className="text-gray-400 font-bold">-</span>
                  <input type="time" value={h.endTime} className="p-2 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold outline-none border border-gray-100 dark:border-slate-700" />
                </div>
              ) : <span className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">Tidak Tersedia</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl flex items-center gap-3 hover:bg-blue-700 transition">
          {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          Simpan Jadwal
        </button>
      </div>

      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-2xl animate-in zoom-in-95">
          <CheckCircle size={20} /> Jadwal diperbarui!
        </div>
      )}
    </div>
  );
};
