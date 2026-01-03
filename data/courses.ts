
export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  type: 'video' | 'quiz';
  orderIndex: number;
  xp: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  totalXp: number;
  lessons: Lesson[];
}

export const ACADEMY_COURSES: Course[] = [
  {
    id: 'wa-business-101',
    title: 'Jago Jualan di WhatsApp Business',
    description: 'Pelajari teknik closing dan manajemen pelanggan menggunakan fitur-fitur WhatsApp Business untuk UMKM.',
    category: 'Go-Digital',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=800',
    totalXp: 200,
    lessons: [
      {
        id: 'wa-l1',
        title: 'Kenapa Harus WhatsApp Business?',
        duration: '03:15',
        videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4', // Mock video
        type: 'video',
        orderIndex: 1,
        xp: 50
      },
      {
        id: 'wa-l2',
        title: 'Setting Profil Toko yang Meyakinkan',
        duration: '04:20',
        videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
        type: 'video',
        orderIndex: 2,
        xp: 50
      },
      {
        id: 'wa-l3',
        title: 'Teknik Labeling & Quick Replies',
        duration: '05:00',
        videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
        type: 'video',
        orderIndex: 3,
        xp: 50
      },
      {
        id: 'wa-q1',
        title: 'Kuis Pemahaman: Jago WA',
        duration: '5 Soal',
        videoUrl: '',
        type: 'quiz',
        orderIndex: 4,
        xp: 50
      }
    ]
  },
  {
    id: 'foto-produk-hp',
    title: 'Foto Produk Keren Hanya dengan HP',
    description: 'Maksimalkan smartphone Anda untuk mengambil foto produk yang menggugah selera dan estetik.',
    category: 'Marketing',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800',
    totalXp: 150,
    lessons: [
      { id: 'fp-l1', title: 'Pencahayaan Alami vs Buatan', duration: '04:30', videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4', type: 'video', orderIndex: 1, xp: 50 },
      { id: 'fp-l2', title: 'Komposisi Rule of Thirds', duration: '03:45', videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4', type: 'video', orderIndex: 2, xp: 50 }
    ]
  }
];
