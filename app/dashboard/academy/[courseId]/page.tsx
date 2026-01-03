
import React, { useState } from 'react';
import { ACADEMY_COURSES, Lesson, Course } from '../../../../data/courses';
import VideoPlayer from '../../../../components/academy/VideoPlayer';
import CertificateCard from '../../../../components/academy/CertificateCard';
import { 
  ChevronLeft, 
  CheckCircle2, 
  Play, 
  HelpCircle, 
  ArrowRight, 
  X, 
  Award,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PlayerLayoutProps {
  courseId: string;
  onBack: () => void;
  userName: string;
}

const PlayerLayout: React.FC<PlayerLayoutProps> = ({ courseId, onBack, userName }) => {
  const course = ACADEMY_COURSES.find(c => c.id === courseId);
  const [activeLessonId, setActiveLessonId] = useState(course?.lessons[0]?.id);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [showXpPopup, setShowXpPopup] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  if (!course) return null;

  const activeLesson = course.lessons.find(l => l.id === activeLessonId);
  const isAllCompleted = completedLessons.length === course.lessons.length;

  const handleLessonComplete = () => {
    if (!activeLessonId) return;
    if (!completedLessons.includes(activeLessonId)) {
      setCompletedLessons(prev => [...prev, activeLessonId]);
      setShowXpPopup(true);
      setTimeout(() => setShowXpPopup(false), 3000);
    }
  };

  const nextLesson = () => {
    const idx = course.lessons.findIndex(l => l.id === activeLessonId);
    if (idx < course.lessons.length - 1) {
      setActiveLessonId(course.lessons[idx + 1].id);
    } else if (completedLessons.length === course.lessons.length) {
      setShowCertificate(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-50 dark:bg-slate-950 flex flex-col z-[100]">
      {/* Navbar */}
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"><ChevronLeft size={20} /></button>
          <div>
            <h1 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">{course.title}</h1>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{completedLessons.length} / {course.lessons.length} Selesai</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-full text-xs font-bold border border-orange-100">
            <Award size={14} /> +{completedLessons.length * 50} XP Gained
          </div>
          <button onClick={onBack} className="p-2 text-gray-400 hover:text-gray-900"><X size={20} /></button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Main Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <AnimatePresence mode="wait">
            {showCertificate ? (
              <motion.div key="cert" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <CertificateCard 
                  userName={userName} 
                  courseTitle={course.title} 
                  date={new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  code={`GRW-${courseId.toUpperCase().slice(0, 3)}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`}
                />
              </motion.div>
            ) : (
              <motion.div key="player" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto space-y-8">
                {activeLesson?.type === 'video' ? (
                  <VideoPlayer 
                    url={activeLesson.videoUrl} 
                    onEnded={handleLessonComplete} 
                    title={activeLesson.title} 
                  />
                ) : (
                  <QuizCard onComplete={handleLessonComplete} />
                )}

                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{activeLesson?.title}</h2>
                      <p className="text-gray-500 mt-2 leading-relaxed">Pelajaran ini membahas pentingnya digitalisasi bagi pertumbuhan ekonomi UMKM di era industri 4.0.</p>
                    </div>
                    {completedLessons.includes(activeLessonId!) && (
                       <button 
                        onClick={nextLesson}
                        className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                       >
                         Lanjut <ArrowRight size={18} />
                       </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Sidebar Playlist */}
        <aside className="w-full lg:w-96 bg-white dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 overflow-y-auto">
          <div className="p-6 border-b border-gray-100 dark:border-slate-800">
            <h3 className="font-bold text-gray-900 dark:text-white">Daftar Materi</h3>
          </div>
          <div className="p-2 space-y-1">
            {course.lessons.map((lesson) => (
              <button 
                key={lesson.id}
                onClick={() => {
                  if (completedLessons.includes(course.lessons[lesson.orderIndex - 2]?.id) || lesson.orderIndex === 1) {
                    setActiveLessonId(lesson.id);
                  }
                }}
                disabled={lesson.orderIndex > 1 && !completedLessons.includes(course.lessons[lesson.orderIndex - 2]?.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left group ${
                  activeLessonId === lesson.id 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400'
                } ${lesson.orderIndex > 1 && !completedLessons.includes(course.lessons[lesson.orderIndex - 2]?.id) ? 'opacity-40 grayscale cursor-not-allowed' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs ${
                  completedLessons.includes(lesson.id) ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-slate-800'
                }`}>
                  {completedLessons.includes(lesson.id) ? <CheckCircle2 size={16} /> : lesson.orderIndex}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold leading-tight">{lesson.title}</p>
                  <div className="flex items-center gap-2 mt-1 opacity-70">
                    {lesson.type === 'video' ? <Play size={10} /> : <HelpCircle size={10} />}
                    <span className="text-[10px] uppercase tracking-wider">{lesson.duration}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {isAllCompleted && (
            <div className="p-6">
              <button 
                onClick={() => setShowCertificate(true)}
                className="w-full py-4 bg-orange-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 hover:bg-orange-600"
              >
                <Award size={20} /> Lihat Sertifikat
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* XP Toast / Popup */}
      <AnimatePresence>
        {showXpPopup && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-white dark:bg-slate-900 px-6 py-4 rounded-full shadow-2xl border-2 border-orange-100 dark:border-orange-900/50 flex items-center gap-3"
          >
            <div className="p-2 bg-orange-100 rounded-full"><Sparkles size={20} className="text-orange-500" /></div>
            <p className="font-black text-gray-900 dark:text-white">+50 XP Berhasil Didapatkan!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const QuizCard = ({ onComplete }: { onComplete: () => void }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-12 border border-gray-100 dark:border-slate-800 shadow-xl text-center space-y-8">
       <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mx-auto">
          <HelpCircle size={40} />
       </div>
       <div className="space-y-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Kuis Pemahaman</h2>
          <p className="text-gray-500">Manakah fitur WhatsApp Business yang paling efektif untuk membalas pesan berulang dengan cepat?</p>
       </div>
       
       <div className="grid grid-cols-1 gap-4 max-w-lg mx-auto">
          {['Broadcast List', 'Quick Replies', 'Auto Reply', 'WhatsApp Ads'].map((opt, i) => (
            <button 
              key={i}
              onClick={() => !submitted && setSelected(i)}
              className={`p-6 rounded-2xl border-2 text-left font-bold transition-all ${
                selected === i ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-gray-100 dark:border-slate-800'
              } ${submitted && i === 1 ? 'border-green-500 bg-green-50' : ''}`}
            >
              {opt}
            </button>
          ))}
       </div>

       {!submitted ? (
         <button 
          onClick={() => { setSubmitted(true); onComplete(); }}
          disabled={selected === null}
          className="px-12 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 disabled:opacity-50"
         >
           Kirim Jawaban
         </button>
       ) : (
         <div className="flex items-center justify-center gap-2 text-green-600 font-bold">
            <CheckCircle2 size={24} /> Jawaban Benar! +50 XP
         </div>
       )}
    </div>
  );
};

export default PlayerLayout;
