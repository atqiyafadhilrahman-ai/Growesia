
import React from 'react';
import { FaqSection } from '../../../components/help/FaqSection';
import { MentorContactCard } from '../../../components/help/MentorContactCard';
import { 
  ShieldCheck, 
  Mail, 
  Clock, 
  MapPin, 
  Phone,
  Sparkles,
  HelpCircle
} from 'lucide-react';

const HelpPage = () => {
  // Mock Mentor Data
  const assignedMentor = {
    name: "Kak Andi Pratama",
    university: "Universitas Indonesia (UI)",
    phone: "6282123456789",
    avatar: "https://picsum.photos/seed/mentor1/200"
  };

  return (
    <div className="animate-in fade-in duration-700 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-black uppercase tracking-widest">
            <HelpCircle size={14} /> Pusat Bantuan Growesia
          </div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Halo! Ada yang bisa kami bantu?</h2>
          <p className="text-gray-500">Cari solusi mandiri atau hubungi pendamping digital Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main: FAQ System */}
        <div className="lg:col-span-8">
           <FaqSection />
        </div>

        {/* Sidebar: Mentor & Direct Support */}
        <div className="lg:col-span-4 space-y-8">
           <MentorContactCard mentor={assignedMentor} />

           <div className="bg-blue-600 dark:bg-blue-900 rounded-[2.5rem] p-8 text-white space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Sparkles size={160} />
              </div>
              <h4 className="text-xl font-black italic tracking-tighter">Bantuan Teknis Khusus</h4>
              <p className="text-xs text-blue-100 leading-relaxed opacity-80">Jika ada masalah berat terkait akun atau pembayaran yang tidak ditemukan di FAQ, hubungi tim IT kami.</p>
              
              <div className="space-y-3">
                 <button className="w-full p-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl flex items-center gap-3 transition">
                    <Mail size={18} />
                    <div className="text-left">
                       <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Email Support</p>
                       <p className="text-sm font-bold">help@growesia.com</p>
                    </div>
                 </button>
                 <button className="w-full p-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl flex items-center gap-3 transition">
                    <Clock size={18} />
                    <div className="text-left">
                       <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Jam Operasional</p>
                       <p className="text-sm font-bold">09:00 - 18:00 WIB</p>
                    </div>
                 </button>
              </div>
           </div>

           <div className="p-8 bg-gray-50 dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 text-center space-y-2">
              <ShieldCheck className="mx-auto text-blue-600" size={32} />
              <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">UU PDP Compliant</p>
              <p className="text-[10px] text-gray-500">Privasi data bantuan Anda dilindungi oleh hukum perlindungan data pribadi Indonesia.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
