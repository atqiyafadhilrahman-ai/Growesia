
import React from 'react';
import { PlayCircle, CheckCircle, Trophy, Clock } from 'lucide-react';
import { Language } from '../translations';

interface MicroLearningProps {
  lang: Language;
}

const MicroLearning: React.FC<MicroLearningProps> = ({ lang }) => {
  const courses = [
    { id: 1, title: lang === 'id' ? 'Dasar Digital Marketing UMKM' : 'MSME Digital Marketing Basics', duration: '5 Min', status: 'completed' },
    { id: 2, title: lang === 'id' ? 'Manajemen Keuangan Sederhana' : 'Simple Financial Management', duration: '7 Min', status: 'in-progress' },
    { id: 3, title: lang === 'id' ? 'Tips Fotografi Produk dengan HP' : 'Mobile Product Photography Tips', duration: '4 Min', status: 'locked' },
    { id: 4, title: lang === 'id' ? 'Optimasi WhatsApp Business' : 'WhatsApp Business Optimization', duration: '6 Min', status: 'locked' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Progress Overview */}
      <div className="bg-blue-900 dark:bg-blue-950 text-white p-8 rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div className="relative z-10 space-y-2 flex-1">
          <h3 className="text-2xl font-bold">{lang === 'id' ? 'Progres Sertifikasi Anda' : 'Your Certification Progress'}</h3>
          <p className="text-blue-200">
            {lang === 'id' ? 'Selesaikan 2 materi lagi untuk mendapatkan Sertifikat Digital.' : 'Complete 2 more modules to get your Digital Certificate.'}
          </p>
          <div className="w-full bg-blue-800 dark:bg-slate-800 rounded-full h-3 mt-4 overflow-hidden border border-blue-700">
            <div className="bg-orange-500 h-full w-[40%] transition-all duration-1000 shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
          </div>
          <p className="text-xs text-blue-300 mt-2">40% {lang === 'id' ? 'Selesai' : 'Completed'}</p>
        </div>
        <div className="bg-blue-800 dark:bg-slate-900/50 p-6 rounded-xl border border-blue-700 dark:border-slate-800 flex flex-col items-center relative z-10 backdrop-blur-sm">
          <Trophy className="text-orange-400 mb-2" size={32} />
          <span className="text-sm font-bold">Level 2: {lang === 'id' ? 'Pejuang Digital' : 'Digital Warrior'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div 
            key={course.id}
            className={`p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 flex items-start gap-4 transition-all hover:shadow-md ${course.status === 'locked' ? 'opacity-60 grayscale' : ''}`}
          >
            <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400">
              <PlayCircle size={24} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-gray-900 dark:text-white leading-tight">{course.title}</h4>
                {course.status === 'completed' && <CheckCircle size={16} className="text-green-500" />}
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-slate-800 rounded text-gray-600 dark:text-gray-300 font-medium capitalize">
                  {course.status.replace('-', ' ')}
                </span>
              </div>
              
              {course.status !== 'locked' && (
                <button className="mt-4 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition">
                  {course.status === 'completed' ? (lang === 'id' ? 'Tonton Ulang' : 'Re-watch') : (lang === 'id' ? 'Lanjutkan Belajar' : 'Continue Learning')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MicroLearning;
