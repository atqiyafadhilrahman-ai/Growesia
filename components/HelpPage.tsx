
import React, { useState } from 'react';
import { 
  Search, MessageCircle, Mail, FileQuestion, Book, Phone, ChevronDown, ChevronUp, ChevronLeft, Globe, CreditCard, Rocket
} from 'lucide-react';
import Logo from './Logo';

interface HelpPageProps {
  onBack: () => void;
}

const HelpPage: React.FC<HelpPageProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Bagaimana cara membuat website dengan AI?", answer: "Cukup masuk ke Dashboard UMKM Anda, pilih menu 'AI Website', masukkan nama bisnis dan kategori, lalu klik 'Generate'." },
    { question: "Apakah pendaftaran QRIS dikenakan biaya?", answer: "Pendaftaran QRIS di Growesia gratis. Namun, terdapat MDR sebesar 0.7% per transaksi." },
    { question: "Bagaimana sistem pendampingan bekerja?", answer: "Anda akan dipasangkan dengan satu Mahasiswa Konsultan yang akan membantu Anda mengoperasikan alat digital." }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <nav className="bg-white dark:bg-slate-900 shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
          <Logo size="md" />
        </div>
        <button onClick={onBack} className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 transition">
          <ChevronLeft size={20} /> Kembali
        </button>
      </nav>

      <header className="bg-blue-900 dark:bg-slate-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold mb-6">Pusat Bantuan</h1>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
            <input 
              type="text" 
              placeholder="Cari solusi..."
              className="w-full pl-14 pr-6 py-4 rounded-2xl text-gray-900 dark:text-white bg-white dark:bg-slate-800 text-lg shadow-xl focus:ring-4 focus:ring-blue-500/20 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 py-16 px-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <HelpIcon icon={<Globe size={24} />} label="Website" />
            <HelpIcon icon={<CreditCard size={24} />} label="Bayar" />
            <HelpIcon icon={<Rocket size={24} />} label="Mentoring" />
            <HelpIcon icon={<Book size={24} />} label="Belajar" />
          </section>

          <section className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-50 dark:hover:bg-slate-800 transition text-gray-900 dark:text-white font-bold"
                >
                  {faq.question}
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed animate-in fade-in duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Kontak Kami</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl text-green-700 dark:text-green-400">
                <MessageCircle size={20} /> <span className="text-sm font-bold">WhatsApp Support</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-700 dark:text-blue-400">
                <Mail size={20} /> <span className="text-sm font-bold">support@growesia.com</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const HelpIcon: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex flex-col items-center gap-2 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 transition-all hover:shadow-md cursor-pointer group">
    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
      {icon}
    </div>
    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{label}</span>
  </div>
);

export default HelpPage;
