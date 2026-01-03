
export interface PrivacySection {
  id: string;
  title: string;
  summary: string;
  content: string[];
}

export const PRIVACY_CONTENT: PrivacySection[] = [
  {
    id: 'pendahuluan',
    title: '1. Pendahuluan',
    summary: 'Growesia sangat menghargai privasi Anda dan berkomitmen melindungi data Anda sesuai dengan UU PDP Indonesia.',
    content: [
      'Selamat datang di Growesia. Kami menyadari bahwa kepercayaan Anda adalah aset terpenting kami. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi serta data bisnis Anda.',
      'Dengan menggunakan layanan Growesia, Anda menyetujui praktik yang dijelaskan dalam dokumen ini. Kami mematuhi Undang-Undang Perlindungan Data Pribadi (UU PDP) Republik Indonesia untuk memastikan keamanan informasi Anda.'
    ]
  },
  {
    id: 'data-dikumpulkan',
    title: '2. Data yang Kami Kumpulkan',
    summary: 'Kami mengumpulkan data identitas, data operasional bisnis, dan rekaman interaksi Anda dengan AI kami.',
    content: [
      'Data Identitas: Nama lengkap, Nomor KTP (untuk verifikasi QRIS), dan bagi Mahasiswa, Nomor Induk Mahasiswa (NIM) serta identitas kampus.',
      'Data Bisnis: Riwayat transaksi, daftar produk, omset bulanan, dan foto lokasi usaha.',
      'Data Aktivitas AI: Kami merekam prompt atau perintah teks yang Anda masukkan ke dalam AI Website Builder untuk meningkatkan akurasi hasil desain.'
    ]
  },
  {
    id: 'penggunaan-data',
    title: '3. Penggunaan Data & Mentoring',
    summary: 'Data bisnis Anda akan dibagikan kepada Mahasiswa Pendamping yang ditugaskan khusus untuk membantu Anda.',
    content: [
      'Penyediaan Layanan: Mengolah data untuk pembuatan website otomatis dan pemrosesan pembayaran QRIS.',
      'Sistem Pendampingan (Mentorship): Dalam model hibrida kami, data pertumbuhan bisnis Anda akan dibagikan secara terbatas kepada Mahasiswa Konsultan yang ditugaskan secara resmi untuk mendampingi Anda.',
      'Pengembangan AI: Data yang telah dinonaktifkan identitasnya (anonymized) dapat digunakan untuk melatih algoritma AI kami agar lebih relevan dengan kebutuhan UMKM di Indonesia.'
    ]
  },
  {
    id: 'berbagi-data',
    title: '4. Berbagi Data dengan Pihak Ketiga',
    summary: 'Kami hanya berbagi data dengan partner resmi seperti Bank Indonesia atau Payment Gateway (Xendit/Midtrans).',
    content: [
      'Payment Gateway: Informasi transaksi dibagikan kepada mitra pemroses pembayaran resmi untuk memvalidasi setiap transaksi QRIS.',
      'Otoritas Hukum: Kami dapat membagikan data jika diwajibkan oleh hukum atau permintaan resmi dari lembaga pemerintah terkait sertifikasi UMKM.'
    ]
  },
  {
    id: 'keamanan',
    title: '5. Keamanan & Enkripsi',
    summary: 'Data Anda dilindungi enkripsi standar perbankan (SSL) dan kontrol akses yang ketat.',
    content: [
      'Kami menggunakan enkripsi SSL/TLS untuk semua transmisi data.',
      'Akses ke data bisnis sensitif dibatasi hanya untuk personel yang berwenang dan sistem yang memerlukan akses tersebut untuk berfungsi.'
    ]
  },
  {
    id: 'hak-pengguna',
    title: '6. Hak Anda sebagai Pengguna',
    summary: 'Anda punya hak untuk melihat, mengubah, atau meminta penghapusan data Anda kapan saja.',
    content: [
      'Hak Akses: Anda dapat meminta salinan data pribadi Anda yang kami simpan.',
      'Hak Koreksi: Anda dapat memperbarui informasi bisnis yang tidak akurat melalui dashboard.',
      'Hak Penghapusan: Anda dapat meminta penutupan akun dan penghapusan data secara permanen, kecuali data transaksi yang harus disimpan menurut hukum perpajakan.'
    ]
  }
];
