// Data pribadi: cukup ubah file ini untuk mengganti isi Hero, Tentang, Kontak, Footer, dan meta SEO
export const profile = {
  name: 'M. Fardian Bilqisthi',
  shortName: 'Fardian',
  initials: 'MF',
  role: 'Full Stack JavaScript Developer',
  pitch:
    'Saya membangun aplikasi web end-to-end dengan JavaScript, dari REST API dan database PostgreSQL sampai client React, termasuk integrasi AI, fitur real-time, dan pembayaran online.',
  location: 'Jakarta, Indonesia',
  email: 'fardianbill@gmail.com',
  cvUrl: '/cv.pdf',
  cvFileName: 'CV_M_Fardian_Bilqisthi.pdf', // nama file saat diunduh
  photo: '/images/profile.webp',
  openToWork: true,
  availability: 'Menerima proyek', // teks badge di Hero dan gambar OG; tampil jika openToWork true
  about: [
    'Lulusan S1 Sistem Informasi dari Universitas Mikroskil yang sedang menyelesaikan bootcamp Full Stack JavaScript di Hacktiv8. Saya terbiasa mengerjakan aplikasi dari awal sampai akhir: merancang ERD dan database, membangun REST API, lalu membuat client React-nya hingga deploy.',
    'Latar belakang Sistem Informasi membuat saya terbiasa menerjemahkan kebutuhan pengguna dan bisnis menjadi solusi teknis yang jelas dan benar-benar berjalan, seperti integrasi Gemini API, pembayaran Midtrans, dan gameplay real-time dengan Socket.IO. Saat ini saya terbuka untuk posisi Full Stack JavaScript Developer maupun proyek freelance.',
  ],
  education: [
    { title: 'Bootcamp Full Stack JavaScript', place: 'Hacktiv8', period: 'Agu – Des 2026' },
    { title: 'S1 Sistem Informasi', place: 'Universitas Mikroskil', period: '2021 – 2026' },
  ],
  socials: {
    github: 'https://github.com/MuhammadFardianBilqisthi',
    linkedin: 'https://www.linkedin.com/in/mfardian',
  },
};

export const navSections = [
  { id: 'about', label: 'Tentang' },
  { id: 'projects', label: 'Proyek' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Kontak' },
];
