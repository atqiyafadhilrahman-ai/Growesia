
import React from 'react';
import { 
  Phone, 
  Wifi, 
  Battery, 
  MoreVertical, 
  Phone as PhoneIcon, 
  Video, 
  ChevronLeft,
  Smile,
  Paperclip,
  Camera,
  Mic
} from 'lucide-react';

interface MobilePreviewProps {
  text: string;
  channel: 'wa' | 'email';
}

const MobilePreview: React.FC<MobilePreviewProps> = ({ text, channel }) => {
  if (channel === 'email') return <EmailPreview text={text} />;

  return (
    <div className="relative w-[320px] h-[640px] bg-slate-800 rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-700 overflow-hidden">
      {/* Screen Container */}
      <div className="w-full h-full bg-[#E5DDD5] dark:bg-slate-950 rounded-[2rem] overflow-hidden flex flex-col relative">
        
        {/* Status Bar */}
        <div className="h-6 flex justify-between px-6 pt-2 text-white bg-[#075E54] dark:bg-slate-900">
          <span className="text-[10px] font-bold">12:00</span>
          <div className="flex gap-1 items-center">
            <Wifi size={10} />
            <Battery size={10} />
          </div>
        </div>

        {/* WA Header */}
        <div className="bg-[#075E54] dark:bg-slate-900 text-white p-4 flex items-center gap-2 shadow-md">
          <ChevronLeft size={20} />
          <div className="w-8 h-8 rounded-full bg-slate-300" />
          <div className="flex-1">
            <p className="text-xs font-bold leading-none">Growesia Official</p>
            <p className="text-[8px] opacity-70">Online</p>
          </div>
          <div className="flex gap-3">
            <Video size={14} />
            <PhoneIcon size={14} />
            <MoreVertical size={14} />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto pattern-wa">
          {text ? (
            <div className="max-w-[85%] bg-white dark:bg-slate-800 p-3 rounded-lg rounded-tl-none shadow-sm relative animate-in zoom-in-95 duration-200">
              <p className="text-[11px] text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{text}</p>
              <div className="text-right mt-1">
                <span className="text-[8px] text-gray-400">12:01</span>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
               <p className="text-xs text-gray-400 text-center italic">Isi konten untuk melihat pratinjau...</p>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-2 flex gap-2 items-center bg-gray-100/50 dark:bg-slate-900/50 backdrop-blur-sm">
           <div className="flex-1 bg-white dark:bg-slate-800 rounded-full h-10 px-4 flex items-center gap-3">
              <Smile size={18} className="text-gray-400" />
              <div className="flex-1 h-2 bg-gray-100 dark:bg-slate-700 rounded-full" />
              <Paperclip size={18} className="text-gray-400" />
              <Camera size={18} className="text-gray-400" />
           </div>
           <div className="w-10 h-10 bg-[#128C7E] rounded-full flex items-center justify-center text-white shadow-md">
              <Mic size={18} />
           </div>
        </div>

      </div>

      {/* Decorative Buttons */}
      <div className="absolute right-[-12px] top-24 w-1 h-12 bg-slate-700 rounded-r-lg" />
      <div className="absolute left-[-12px] top-20 w-1 h-8 bg-slate-700 rounded-l-lg" />
      <div className="absolute left-[-12px] top-32 w-1 h-16 bg-slate-700 rounded-l-lg" />
    </div>
  );
};

const EmailPreview = ({ text }: { text: string }) => (
  <div className="w-[360px] h-[640px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden flex flex-col">
    <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50 dark:bg-slate-800/50">
       <span className="text-[10px] font-bold text-gray-400">Preview: Marketing Email</span>
       <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
       </div>
    </div>
    <div className="p-6 space-y-4">
       <div className="pb-4 border-b border-gray-100 dark:border-slate-800">
          <p className="text-[10px] text-gray-400">Subject:</p>
          <p className="text-xs font-bold text-gray-900 dark:text-white">Ada Promo Menarik Buat Kamu! 🎉</p>
       </div>
       <div className="space-y-4">
          <div className="w-full h-32 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
             <span className="text-xs text-blue-600 font-bold uppercase tracking-widest">Header Image</span>
          </div>
          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{text || 'Konten email Anda akan muncul di sini...'}</p>
          <button className="w-full py-3 bg-blue-600 text-white rounded-lg text-xs font-bold">CTA Button</button>
       </div>
    </div>
  </div>
);

export default MobilePreview;
