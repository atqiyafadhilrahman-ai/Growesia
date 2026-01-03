
import React, { useState } from 'react';
import { QrCode, CreditCard, Wallet, Download, Copy, Play, CheckCircle, XCircle, Loader2, History, ShieldCheck } from 'lucide-react';
import { Language } from '../translations';
import { Transaction } from '../types';
import { mockPaymentAPI } from '../services/payment';
import { motion } from 'framer-motion';

interface QRISPaymentProps {
  lang: Language;
  transactions: Transaction[];
  onSimulateTransaction: (tx: Transaction) => void;
}

type SimulationStep = 'idle' | 'connecting' | 'verifying' | 'completing';

const QRISPayment: React.FC<QRISPaymentProps> = ({ lang, transactions, onSimulateTransaction }) => {
  const [step, setStep] = useState<SimulationStep>('idle');
  const [lastResult, setLastResult] = useState<'success' | 'failed' | null>(null);

  const simulatePayment = async () => {
    if (step !== 'idle') return;
    
    setStep('connecting');
    setLastResult(null);

    try {
      // Step 1: Connecting (Visual feedback handled by state)
      await new Promise(r => setTimeout(r, 800));
      setStep('verifying');
      
      // Step 2: Call the Mock API Service
      const transaction = await mockPaymentAPI();
      
      // Step 3: Completing
      setStep('completing');
      await new Promise(r => setTimeout(r, 600));

      // Update global state and local feedback
      onSimulateTransaction(transaction);
      setLastResult(transaction.status === 'Berhasil' ? 'success' : 'failed');
    } catch (error) {
      console.error("Simulation error:", error);
      setLastResult('failed');
    } finally {
      setStep('idle');
      // Reset result message after 5 seconds
      setTimeout(() => setLastResult(null), 5000);
    }
  };

  const getStepText = () => {
    if (lang === 'id') {
      switch(step) {
        case 'connecting': return 'Menghubungkan ke Bank...';
        case 'verifying': return 'Memverifikasi Saldo...';
        case 'completing': return 'Menyelesaikan Transaksi...';
        default: return 'Simulasikan Pembayaran';
      }
    } else {
      switch(step) {
        case 'connecting': return 'Connecting to Bank...';
        case 'verifying': return 'Verifying Balance...';
        case 'completing': return 'Completing Transaction...';
        default: return 'Simulate Payment';
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* QR Code Section */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col items-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            {lang === 'id' ? 'Kode QRIS Toko Anda' : 'Your Store QRIS Code'}
          </h3>
          
          <div className="w-64 h-64 bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-700 shadow-lg rounded-xl p-4 flex items-center justify-center relative mb-8 group cursor-pointer overflow-hidden">
            <QrCode size={200} className="text-gray-900 dark:text-white group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <div className="p-3 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-lg">
                  <ShieldCheck className="text-blue-600" size={32} />
               </div>
            </div>
          </div>

          <div className="w-full space-y-4">
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
            >
              <Download size={18} />
              {lang === 'id' ? 'Unduh QRIS' : 'Download QRIS'}
            </motion.button>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold border border-gray-200 dark:border-slate-700 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
            >
              <Copy size={18} />
              {lang === 'id' ? 'Salin Tautan' : 'Copy Link'}
            </motion.button>
          </div>
        </div>

        {/* Info & Simulation Section */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Mock API Simulation Controls */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border-2 border-orange-100 dark:border-orange-900/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
               <span className="text-[10px] font-bold px-3 py-1 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-full uppercase tracking-widest border border-orange-200 dark:border-orange-900/50">
                Live Gateway API
               </span>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
               <div className="flex-1 space-y-4">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Play size={24} className="text-orange-500" />
                    {lang === 'id' ? 'Simulator Transaksi UMKM' : 'MSME Transaction Simulator'}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {lang === 'id' 
                      ? 'Integrasi API Growesia memungkinkan Anda untuk mensimulasikan arus kas masuk. Klik tombol untuk memicu transaksi fiktif dari pelanggan melalui gateway pembayaran kami.' 
                      : 'Growesia API integration allows you to simulate incoming cash flow. Click the button to trigger a fictitious customer transaction through our payment gateway.'}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
                    <motion.button 
                      whileHover={step === 'idle' ? { scale: 1.02 } : {}}
                      whileTap={step === 'idle' ? { scale: 0.97 } : {}}
                      onClick={simulatePayment}
                      disabled={step !== 'idle'}
                      className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all min-w-[240px] shadow-lg ${
                        step !== 'idle'
                          ? 'bg-gray-100 dark:bg-slate-800 text-gray-400 cursor-not-allowed' 
                          : 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/30'
                      }`}
                    >
                      {step !== 'idle' ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          <span>{getStepText()}</span>
                        </>
                      ) : (
                        <>
                          <CreditCard size={20} />
                          <span>{getStepText()}</span>
                        </>
                      )}
                    </motion.button>

                    {lastResult === 'success' && (
                      <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold text-sm bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg animate-in fade-in slide-in-from-left-2">
                        <CheckCircle size={18} />
                        {lang === 'id' ? 'Selesai: Dana Diterima!' : 'Success: Funds Received!'}
                      </div>
                    )}
                    {lastResult === 'failed' && (
                      <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-sm bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg animate-in fade-in slide-in-from-left-2">
                        <XCircle size={18} />
                        {lang === 'id' ? 'Gagal: Masalah Koneksi' : 'Failed: Connection Issue'}
                      </div>
                    )}
                  </div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Wallet size={20} className="text-blue-600 dark:text-blue-400" />
                {lang === 'id' ? 'E-Wallet Terhubung' : 'Linked E-Wallets'}
              </h4>
              <div className="flex flex-wrap gap-3">
                {['GOPAY', 'OVO', 'SHOPEE', 'DANA', 'LINKAJA'].map(m => (
                  <div key={m} className="px-3 py-1.5 bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 rounded-lg text-[10px] font-extrabold border border-gray-100 dark:border-slate-700">
                    {m}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <History size={20} className="text-blue-600 dark:text-blue-400" />
                {lang === 'id' ? 'Ringkasan Hari Ini' : 'Today\'s Summary'}
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{lang === 'id' ? 'Total Transaksi' : 'Total Transactions'}</span>
                  <span className="font-bold text-gray-900 dark:text-white">{transactions.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{lang === 'id' ? 'Omset Masuk' : 'Incoming Revenue'}</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    Rp {transactions.filter(t => t.status === 'Berhasil').reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 dark:bg-blue-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
               <ShieldCheck size={160} />
            </div>
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2">Omni-Channel Protection</h4>
              <p className="text-sm text-blue-100 mb-4 leading-relaxed opacity-90">
                {lang === 'id' 
                  ? 'Setiap transaksi melalui QRIS Growesia dilindungi oleh asuransi pedagang. Dana Anda aman dan siap dicairkan ke rekening bank utama kapan saja.' 
                  : 'Every transaction through Growesia QRIS is protected by merchant insurance. Your funds are safe and ready to be disbursed to your main bank account anytime.'}
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/30 rounded-full text-xs font-bold border border-blue-400/30">
                <ShieldCheck size={14} className="text-blue-200" />
                {lang === 'id' ? 'Terverifikasi Bank Indonesia' : 'Bank Indonesia Verified'}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default QRISPayment;
