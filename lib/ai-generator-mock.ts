
import { WebsiteConfig, Section } from '../types/website';

export const generateWebsiteAI = async (
  name: string, 
  industry: string, 
  vibe: string, 
  description: string
): Promise<WebsiteConfig> => {
  // Simulate AI "Thinking"
  await new Promise(r => setTimeout(r, 2500));

  const colors: Record<string, { primary: string, secondary: string }> = {
    'Kuliner': { primary: '#EF4444', secondary: '#FDE68A' }, // Red/Yellow
    'Fashion': { primary: '#111827', secondary: '#F3F4F6' }, // Black/White
    'Jasa': { primary: '#2563EB', secondary: '#DBEAFE' },   // Blue
    'Kerajinan': { primary: '#92400E', secondary: '#FEF3C7' }, // Brown
  };

  const selectedColors = colors[industry] || { primary: '#2563EB', secondary: '#DBEAFE' };

  const sections: Section[] = [
    {
      id: 'hero-1',
      type: 'hero',
      isVisible: true,
      content: {
        headline: `Selamat Datang di ${name}`,
        subheadline: description || `Menyediakan produk ${industry} terbaik dengan kualitas terjamin.`,
        ctaText: 'Pesan via WhatsApp',
        imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800'
      }
    },
    {
      id: 'features-1',
      type: 'features',
      isVisible: true,
      content: {
        title: 'Mengapa Memilih Kami?',
        items: [
          { title: 'Kualitas Premium', desc: 'Bahan pilihan terbaik.' },
          { title: 'Harga Terjangkau', desc: 'Sesuai dengan kantong UMKM.' },
          { title: 'Pelayanan Ramah', desc: 'Respon cepat via WhatsApp.' }
        ]
      }
    },
    {
      id: 'products-1',
      type: 'products',
      isVisible: true,
      content: {
        title: 'Produk Unggulan',
        items: [
          { name: 'Produk Best Seller 1', price: 'Rp 25.000', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400' },
          { name: 'Produk Best Seller 2', price: 'Rp 45.000', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=400' }
        ]
      }
    },
    {
      id: 'contact-1',
      type: 'contact',
      isVisible: true,
      content: {
        address: 'Jl. Raya Digital No. 123, Bandung',
        whatsapp: '08123456789',
        instagram: `@${name.toLowerCase().replace(/\s/g, '')}`
      }
    }
  ];

  return {
    id: Math.random().toString(36).substr(2, 9),
    businessName: name,
    theme: {
      primaryColor: selectedColors.primary,
      secondaryColor: selectedColors.secondary,
      font: vibe === 'Elegant' ? 'serif' : 'sans'
    },
    sections
  };
};
