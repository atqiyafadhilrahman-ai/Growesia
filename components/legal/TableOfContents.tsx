
import React, { useEffect, useState } from 'react';
import { PrivacySection } from '../../lib/privacy-content';
import { motion } from 'framer-motion';

interface TOCProps {
  sections: PrivacySection[];
}

export const TableOfContents: React.FC<TOCProps> = ({ sections }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="space-y-1">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 text-sm font-semibold ${
            activeId === section.id 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 translate-x-1' 
              : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <div className={`w-1.5 h-1.5 rounded-full transition-all ${activeId === section.id ? 'bg-white scale-125' : 'bg-transparent'}`} />
          {section.title}
        </button>
      ))}
    </nav>
  );
};
