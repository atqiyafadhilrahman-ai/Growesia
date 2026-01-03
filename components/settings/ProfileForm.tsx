
import React, { useState } from 'react';
import { useForm } from 'https://esm.sh/react-hook-form@^7.48.2';
import { zodResolver } from 'https://esm.sh/@hookform/resolvers@^3.3.2/zod';
import { ProfileSchema, ProfileFormValues } from '../../lib/validators/settings';
import { Camera, AlertTriangle, Save, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ProfileForm = () => {
  const [logoPreview, setLogoPreview] = useState("https://picsum.photos/seed/store/200");
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const { register, handleSubmit, formState: { errors, isDirty }, watch } = useForm<ProfileFormValues>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      businessName: "Seblak Juara Bandung",
      slogan: "Pedasnya Juara, Rasanya Nagih!",
      category: "Kuliner",
      email: "kontak@seblakjuara.com",
      whatsapp: "081234567890",
    }
  });

  const selectedCategory = watch("category");

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSaving(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1500));
    setIsSaving(false);
    setShowToast(true);
    setTimeout(() => setShowToast(null), 3000);
    console.log("Saving Profile:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm space-y-10">
        
        {/* Logo Upload */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-blue-50 dark:border-slate-800 overflow-hidden shadow-xl">
              <img src={logoPreview} alt="Store Logo" className="w-full h-full object-cover transition group-hover:scale-110" />
            </div>
            <label className="absolute bottom-0 right-0 p-2.5 bg-blue-600 text-white rounded-full shadow-lg cursor-pointer hover:bg-blue-700 transition active:scale-90">
              <Camera size={20} />
              <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                if (e.target.files?.[0]) setLogoPreview(URL.createObjectURL(e.target.files[0]));
              }} />
            </label>
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Logo Toko (Min. 500x500px)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Nama Bisnis</label>
            <input 
              {...register("businessName")}
              className={`w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 transition-all ${errors.businessName ? 'ring-2 ring-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.businessName && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.businessName.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Tagline / Slogan</label>
            <input 
              {...register("slogan")}
              placeholder="Contoh: Solusi Digital Anda"
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Kategori Bisnis</label>
            <select 
              {...register("category")}
              className="w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
            >
              <option value="Kuliner">Kuliner</option>
              <option value="Fashion">Fashion</option>
              <option value="Jasa">Jasa</option>
              <option value="Retail">Retail</option>
            </select>
            {selectedCategory === 'Fashion' && (
              <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-xl mt-2 animate-in slide-in-from-top-2">
                <AlertTriangle size={14} />
                <p className="text-[10px] font-bold leading-tight uppercase tracking-tight">Kategori berubah: Jangan lupa perbarui tema Website AI Anda!</p>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">WhatsApp Bisnis</label>
            <input 
              {...register("whatsapp")}
              placeholder="08..."
              className={`w-full p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl outline-none focus:ring-2 transition-all ${errors.whatsapp ? 'ring-2 ring-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.whatsapp && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.whatsapp.message}</p>}
          </div>
        </div>
      </div>

      {/* Sticky Save Bar */}
      <AnimatePresence>
        {isDirty && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-24 right-6 md:bottom-12 md:right-12 z-[60]"
          >
            <button 
              type="submit"
              disabled={isSaving}
              className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-500/30 flex items-center gap-3 hover:bg-blue-700 hover:scale-105 transition active:scale-95 disabled:opacity-50"
            >
              {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              Simpan Perubahan
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 animate-in zoom-in-95">
          <CheckCircle size={20} /> Profil berhasil diperbarui!
        </div>
      )}
    </form>
  );
};
