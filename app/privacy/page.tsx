
import React from 'react';
import { PRIVACY_CONTENT } from '../../lib/privacy-content';
import { TableOfContents } from '../../components/legal/TableOfContents';
import { 
  ShieldCheck, 
  Info, 
  ChevronLeft, 
  Mail, 
  FileText, 
  Lock,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';

const PrivacyPolicyPage = () => {
  const lastUpdated = "20 Maret 2024";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-blue-100 dark:selection:bg-blue-900/40">
      {/* Hero Header */}
      <section className="bg-gray-50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-800 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl"
            >
              <ShieldCheck size={40} />
            </motion.div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                Kebijakan Privasi
              </h1>
              <div className="flex items-center justify-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-4 py-1.5 rounded-full w-fit mx-auto">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                Terakhir diperbarui: {lastUpdated}
              </div>
            </div>
            <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Kami berkomitmen penuh untuk melindungi privasi data UMKM, Mitra Kampus, dan seluruh ekosistem Growesia dengan transparansi total.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Sticky Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 space-y-8">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Daftar Isi</p>
                <TableOfContents sections={PRIVACY_CONTENT} />
              </div>

              <div className="p-6 bg-blue-600 rounded-3xl text-white space-y-4 shadow-xl shadow-blue-500/20">
                <Lock size={24} className="opacity-80" />
                <h4 className="font-bold">Keamanan Prioritas Utama</h4>
                <p className="text-xs opacity-80 leading-relaxed">
                  Growesia menggunakan standar enkripsi AES-256 yang setara dengan keamanan perbankan internasional.
                </p>
              </div>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 space-y-20 max-w-3xl">
            {PRIVACY_CONTENT.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-32 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                    {section.title}
                  </h2>
                  <div className="w-12 h-1 bg-blue-600 rounded-full" />
                </div>

                {/* Ringkasnya Box */}
                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-3xl border border-blue-100 dark:border-blue-800/50 flex gap-4 items-start">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                    <Info size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black text-blue-700 dark:text-blue-300 uppercase tracking-wider">Ringkasnya:</p>
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100 leading-relaxed italic">
                      {section.summary}
                    </p>
                  </div>
                </div>

                {/* Legal Text */}
                <div className="prose prose-lg dark:prose-invert max-w-none prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-p:leading-relaxed space-y-6">
                  {section.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* Contact Support Section */}
            <section className="pt-12 border-t border-gray-100 dark:border-slate-800">
              <div className="bg-gray-900 dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative z-10 space-y-8">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-3xl font-bold">Butuh Penjelasan Lebih Lanjut?</h3>
                    <p className="text-gray-400">Tim Perlindungan Data (DPO) kami siap menjawab pertanyaan Anda mengenai privasi.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a 
                      href="mailto:privacy@growesia.com" 
                      className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition group"
                    >
                      <div className="p-3 bg-blue-600 rounded-xl group-hover:scale-110 transition">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Resmi</p>
                        <p className="font-bold">privacy@growesia.com</p>
                      </div>
                    </a>
                    <div className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl group">
                      <div className="p-3 bg-green-600 rounded-xl group-hover:scale-110 transition">
                        <MessageSquare size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">WhatsApp DPO</p>
                        <p className="font-bold">+62 821 2345 6789</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] pt-8">
                    Growesia Indonesia &copy; 2024 &bull; Menjaga Kepercayaan Bangsa
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;
