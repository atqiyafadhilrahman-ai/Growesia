
import React from 'react';
import { WebsiteConfig, Section } from '../../types/website';
import { MessageCircle, Check, MapPin, Instagram } from 'lucide-react';

interface WebsiteRendererProps {
  config: WebsiteConfig;
}

export const WebsiteRenderer: React.FC<WebsiteRendererProps> = ({ config }) => {
  const { theme } = config;

  return (
    <div className={`w-full min-h-screen bg-white ${theme.font === 'serif' ? 'font-serif' : 'font-sans'}`}>
      {config.sections.filter(s => s.isVisible).map((section) => (
        <SectionComponent key={section.id} section={section} theme={theme} />
      ))}
    </div>
  );
};

const SectionComponent: React.FC<{ section: Section, theme: WebsiteConfig['theme'] }> = ({ section, theme }) => {
  switch (section.type) {
    case 'hero':
      return (
        <section className="relative py-20 px-6 text-center bg-gray-50 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundColor: theme.primaryColor }}></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              {section.content.headline}
            </h1>
            <p className="text-lg text-gray-600">
              {section.content.subheadline}
            </p>
            <button 
              className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-full shadow-xl transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: theme.primaryColor }}
            >
              <MessageCircle size={20} />
              {section.content.ctaText}
            </button>
            <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl">
              <img src={section.content.imageUrl} alt="Hero" className="w-full h-64 object-cover" />
            </div>
          </div>
        </section>
      );

    case 'features':
      return (
        <section className="py-16 px-6 bg-white">
          <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">{section.content.title}</h2>
          <div className="grid grid-cols-1 gap-8">
            {section.content.items.map((item: any, i: number) => (
              <div key={i} className="flex items-start gap-4">
                <div className="p-2 rounded-full text-white" style={{ backgroundColor: theme.primaryColor }}>
                  <Check size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case 'products':
      return (
        <section className="py-16 px-6 bg-gray-50">
          <h2 className="text-2xl font-bold mb-8 text-gray-900">{section.content.title}</h2>
          <div className="grid grid-cols-1 gap-6">
            {section.content.items.map((item: any, i: number) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <img src={item.img} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-blue-600 font-bold" style={{ color: theme.primaryColor }}>{item.price}</p>
                </div>
                <button className="p-3 rounded-xl bg-green-50 text-green-600">
                  <MessageCircle size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>
      );

    case 'contact':
      return (
        <footer className="py-16 px-6 text-white" style={{ backgroundColor: theme.primaryColor }}>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin size={24} className="opacity-70" />
              <div>
                <p className="font-bold">Alamat</p>
                <p className="text-sm opacity-80">{section.content.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Instagram size={24} className="opacity-70" />
              <div>
                <p className="font-bold">Instagram</p>
                <p className="text-sm opacity-80">{section.content.instagram}</p>
              </div>
            </div>
            <div className="pt-8 border-t border-white/20 text-center">
              <p className="text-sm opacity-60">© 2024 Dibuat dengan Growesia</p>
            </div>
          </div>
        </footer>
      );

    default:
      return null;
  }
};
