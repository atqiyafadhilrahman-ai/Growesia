
export interface FAQItem {
  question: string;
  answer: string;
  tags: string[];
}

export interface FAQCategory {
  id: string;
  title: string;
  icon: string;
  items: FAQItem[];
}

export const FAQ_DATA: FAQCategory[] = [
  {
    id: 'start',
    title: '🚀 Memulai',
    icon: 'Rocket',
    items: [
      {
        question: "Bagaimana cara daftar di Growesia?",
        answer: "Klik tombol 'Mulai Digitalisasi' di halaman depan, pilih peran sebagai 'UMKM', lalu masukkan email dan nama bisnis Anda. Mudah, kan?",
        tags: ["daftar", "akun", "login"]
      },
      {
        question: "Apakah saya harus punya laptop untuk pakai Growesia?",
        answer: "Tidak perlu! Growesia didesain agar nyaman dipakai langsung dari HP Anda. Semua fitur bisa diakses lewat browser smartphone.",
        tags: ["hp", "laptop", "akses"]
      }
    ]
  },
  {
    id: 'store',
    title: '🛒 Toko & Produk',
    icon: 'ShoppingBag',
    items: [
      {
        question: "Bagaimana cara ubah desain website saya?",
        answer: "Masuk ke menu 'AI Website', lalu klik tombol 'Ubah Tema'. Anda bisa memilih warna dan gaya yang baru sesuai keinginan.",
        tags: ["website", "desain", "tema"]
      },
      {
        question: "Foto produk saya gelap, ada solusinya?",
        answer: "Tentu! Anda bisa tonton materi 'Tips Fotografi Produk' di menu 'Pembelajaran', atau minta bantuan Kakak Pendamping untuk bantu edit foto.",
        tags: ["foto", "produk", "gelap"]
      }
    ]
  },
  {
    id: 'payment',
    title: '💳 Pembayaran (QRIS)',
    icon: 'CreditCard',
    items: [
      {
        question: "Kapan dana hasil jualan cair ke rekening?",
        answer: "Dana jualan Anda akan otomatis dipindahkan ke rekening bank yang terdaftar setiap hari kerja pada pukul 10.00 WIB.",
        tags: ["cair", "dana", "qris", "uang"]
      },
      {
        question: "Berapa biaya admin jualan pakai QRIS?",
        answer: "Biaya admin (MDR) adalah 0.7% sesuai standar Bank Indonesia. Tidak ada biaya tambahan tersembunyi dari Growesia.",
        tags: ["biaya", "admin", "potongan"]
      }
    ]
  },
  {
    id: 'marketing',
    title: '📢 Pemasaran',
    icon: 'Megaphone',
    items: [
      {
        question: "Apa itu WA Blast?",
        answer: "Fitur untuk mengirim pesan promo ke banyak pelanggan sekaligus. Tenang saja, AI kami akan membantu Anda menyusun kata-katanya agar menarik.",
        tags: ["wa", "promo", "iklan"]
      }
    ]
  }
];
