
import React from 'react';
// Added missing Course type import from the relative path to data/courses
import { ACADEMY_COURSES, Course } from '../../../data/courses';
import { PlayCircle, Clock, Trophy, Sparkles, BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

interface AcademyPageProps {
  onSelectCourse: (id: string) => void;
  lang: string;
}

const AcademyPage: React.FC<AcademyPageProps> = ({ onSelectCourse, lang }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Hero Stats */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <GraduationCap size={200} />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs font-bold text-blue-300 uppercase tracking-widest">
              <Sparkles size={14} /> Level 2: Pejuang Digital
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight">Terus Belajar, <br/>Kembangkan Bisnismu</h1>
            <p className="text-blue-100/70 max-w-sm">Selesaikan materi wajib untuk mendapatkan Sertifikat Digital resmi dari Growesia.</p>
            
            <div className="flex gap-8 pt-4 border-t border-white/10">
              <div>
                <p className="text-2xl font-black">1.250</p>
                <p className="text-[10px] uppercase font-bold opacity-50 tracking-widest">Total XP</p>
              </div>
              <div>
                <p className="text-2xl font-black">4</p>
                <p className="text-[10px] uppercase font-bold opacity-50 tracking-widest">Kursus Selesai</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 space-y-4">
             <div className="flex justify-between items-center text-sm">
                <span className="font-bold flex items-center gap-2"><Clock size={16} /> Lanjutkan: Jago WA</span>
                <span className="opacity-70">75%</span>
             </div>
             <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="h-full bg-orange-500" />
             </div>
             <button 
              onClick={() => onSelectCourse('wa-business-101')}
              className="w-full py-3 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition"
             >
               Lanjut Belajar
             </button>
          </div>
        </div>
      </div>

      {/* Catalog */}
      <div className="space-y-12">
        {['Go-Digital', 'Marketing'].map((cat) => (
          <section key={cat} className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">{cat === 'Go-Digital' ? 'Materi Wajib Go-Digital' : 'Strategi Jualan'}</h3>
                <p className="text-sm text-gray-500">Pelajari pondasi utama transformasi digital.</p>
              </div>
              <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                Lihat Semua <ChevronRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ACADEMY_COURSES.filter(c => c.category === cat).map((course) => (
                <CourseCard key={course.id} course={course} onClick={() => onSelectCourse(course.id)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

// CourseCard component now correctly references the Course type
const CourseCard = ({ course, onClick }: { course: Course, onClick: () => void }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    onClick={onClick}
    className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 dark:border-slate-800 cursor-pointer group hover:shadow-2xl transition-all"
  >
    <div className="relative aspect-[16/10] overflow-hidden">
      <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg">
        +{course.totalXp} XP
      </div>
    </div>
    <div className="p-6 space-y-3">
      <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">{course.title}</h4>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1"><BookOpen size={14} /> {course.lessons.length} Pelajaran</span>
        <span className="flex items-center gap-1"><Clock size={14} /> {course.lessons.reduce((acc, l) => acc + (l.type === 'video' ? 4 : 0), 0)} Menit</span>
      </div>
    </div>
  </motion.div>
);

export default AcademyPage;
