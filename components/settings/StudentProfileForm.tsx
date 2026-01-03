
import React, { useState } from 'react';
import { useForm } from 'https://esm.sh/react-hook-form@^7.48.2';
import { zodResolver } from 'https://esm.sh/@hookform/resolvers@^3.3.2/zod';
import { StudentProfileSchema, StudentProfileValues } from '../../lib/validators/student-settings';
import { Camera, GraduationCap, Save, Loader2, CheckCircle, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const StudentProfileForm = () => {
  const [avatarPreview, setAvatarPreview] = useState("https://picsum.photos/seed/consultant/200");
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm<StudentProfileValues>({
    resolver: zodResolver(StudentProfileSchema),
    defaultValues: {
      fullName: "Andi Pratama",
      university: "Universitas Indonesia (UI)",
      major: "Manajemen Bisnis",
      semester: "6",
      email: "andi.ui@growesia.com",
      whatsapp: "082123456789",
      bio: "Semangat membantu UMKM lokal naik kelas dengan sentuhan teknologi digital."
    }
  });

  const onSubmit = async (data: StudentProfileValues) => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSaving(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-10">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-gray-50 dark:border-slate-800 pb-10">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-blue-50 dark:border-slate-800 overflow-hidden shadow-xl">
              <img src={avatarPreview} alt="Consultant" className="w-full h-full object-cover transition group-hover:scale-110" />
            </div>
            <label className="absolute bottom-0 right-0 p-2.5 bg-blue-600 text-white rounded-full shadow-lg cursor-pointer hover:bg-blue-700 transition">
              <Camera size={20} />
              <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                if (e.target.files?.[0]) setAvatarPreview(URL.createObjectURL(e.target.files[0]));
              }} />
            </label>
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-3">
             <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                   <Award size={12} /> Level 5 Pendamping
                </span>
                <span className="text-xs font-bold text-gray-400">1,250 XP</span>
             </div>
             <h3 className="text-2xl font-black text-gray-900 dark:text-white">Identitas Mahasiswa</h3>
             <p className="text-sm text-gray-500 max-w-md">Data ini akan terlihat oleh UMKM yang Anda dampingi untuk membangun kepercayaan.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Nama Lengkap</label>
            <input 
              {...register("fullName")}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Asal Universitas</label>
            <div className="relative">
              <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                {...register("university")}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Program Studi</label>
            <input 
              {...register("major")}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Semester Aktif</label>
            <input 
              {...register("semester")}
              type="number"
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Bio Pendamping (Moto)</label>
            <textarea 
              {...register("bio")}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none text-sm"
              placeholder="Jelaskan sedikit tentang diri Anda..."
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isDirty && (
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-12 right-12 z-[60]">
            <button 
              type="submit"
              disabled={isSaving}
              className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-2xl flex items-center gap-3 hover:bg-blue-700 transition"
            >
              {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              Simpan Profil
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 animate-in zoom-in-95">
          <CheckCircle size={20} /> Profil diperbarui!
        </div>
      )}
    </form>
  );
};
