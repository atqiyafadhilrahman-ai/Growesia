
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Linkedin, Github, Globe } from 'lucide-react';

const founders = [
  {
    name: "Atqiya Fadhil Rahman",
    role: "CEO & Founder",
    bio: "Visioner strategi bisnis dengan pengalaman 5 tahun dalam pengembangan ekosistem digital UMKM.",
    image: "https://picsum.photos/seed/atqiya/400",
    skills: ["Strategy", "Leadership", "Partnership"],
    linkedin: "#"
  },
  {
    name: "Wenning Galih",
    role: "CPO & Co-Founder",
    bio: "Pakar Product Design & UI/UX yang berfokus menciptakan alat digital inklusif bagi pemilik usaha tradisional.",
    image: "https://picsum.photos/seed/wenning/400",
    skills: ["Product Design", "UX Strategy", "Empathy"],
    linkedin: "#"
  },
  {
    name: "Ujang Taryana",
    role: "CTO & Co-Founder",
    bio: "AI Engineer spesialis Python & NLP yang berdedikasi mengintegrasikan AI tercanggih ke dalam solusi praktis.",
    image: "https://picsum.photos/seed/ujang/400",
    skills: ["AI Engine", "Python", "Cloud Architecture"],
    linkedin: "#"
  }
];

// Added explicit Variants type to fix ease string literal inference errors
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Added explicit Variants type to fix ease string literal inference errors
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export const TeamGrid = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-4xl font-black text-gray-900 dark:text-white">Dibalik Layar Growesia</h2>
        <p className="text-gray-500 max-w-xl mx-auto">Tim ahli yang berdedikasi menjembatani kesenjangan digital di Indonesia.</p>
        <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
      >
        {founders.map((founder, idx) => (
          <motion.div 
            key={idx}
            variants={cardVariants}
            className="group"
          >
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-2xl hover:-translate-y-2">
              <div className="relative mb-8">
                <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={founder.image} alt={founder.name} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-2xl shadow-xl">
                  <Linkedin size={20} />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-black text-gray-900 dark:text-white">{founder.name}</h4>
                  <p className="text-blue-600 dark:text-blue-400 font-bold text-sm tracking-wide uppercase">{founder.role}</p>
                </div>
                
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed italic">
                  "{founder.bio}"
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {founder.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-gray-50 dark:bg-slate-800 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase rounded-full border border-gray-100 dark:border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
