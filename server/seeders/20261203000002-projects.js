'use strict';

// Proyek dari CV. Link repo dikosongkan sampai repo-nya publik; isi lewat panel admin.
const projects = [
  {
    title: 'BigFam Cake Pre-order App',
    summary: 'Aplikasi pre-order toko kue dengan rekomendasi kue berbasis AI dan pembayaran online, dibangun sendiri.',
    description:
      'Pelanggan memesan kue secara pre-order, mendapat rekomendasi kue dari katalog sesuai acara, jumlah tamu, dan budget, lalu membayar online. Admin mengelola produk dan pesanan dari dashboard terpisah.',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Redux Toolkit', 'Tailwind CSS', 'Gemini API', 'Midtrans', 'AWS EC2', 'Vercel'],
    imageUrl: '/images/projects/bigfam.jpg',
    demoUrl: 'https://bigfam.web.id/',
    repoUrl: null,
    problem:
      'Pelanggan toko kue sering bingung memilih kue yang pas untuk acaranya, sementara pemesanan pre-order dan pembayaran masih diurus secara manual.',
    solution:
      'Web app pre-order dengan katalog produk, rekomendasi kue dari Gemini API berdasarkan acara, jumlah tamu, dan budget, login dengan Google, serta pembayaran online lewat Midtrans Snap.',
    role:
      'Fullstack Developer, dikerjakan sendiri: REST API dengan Express, Sequelize, dan PostgreSQL untuk CRUD produk, pre-order, dan riwayat pesanan; Google OAuth dengan JWT serta otorisasi admin dan customer; integrasi Midtrans Snap (sandbox) dengan verifikasi webhook; client React (Vite), Redux Toolkit, React Router, dan Tailwind CSS.',
    result:
      'Aplikasi berjalan live di bigfam.web.id, dengan API di AWS EC2 dan client di Vercel. Seluruh alur dari rekomendasi AI sampai pembayaran bisa dicoba langsung.',
    displayOrder: 1,
  },
  {
    title: 'Dapu.co Coffee E-commerce',
    summary: 'Toko online kopi Arabika Gayo dengan pencarian produk, infinite scroll, dan wishlist, dibangun sendiri.',
    description:
      'Pengunjung bisa mencari dan memfilter katalog kopi, menggulir produk tanpa pindah halaman, lalu menyimpan produk favorit ke wishlist setelah login. Halaman utama dan detail produk dirender di server agar mudah ditemukan mesin pencari.',
    techStack: ['Next.js', 'TypeScript', 'MongoDB Atlas', 'Tailwind CSS', 'JWT', 'Zod', 'Vercel'],
    imageUrl: '/images/projects/dapu-co.jpg',
    demoUrl: 'https://dapu-co.vercel.app',
    repoUrl: null,
    problem:
      'Toko kopi lokal butuh etalase online sendiri yang mudah ditemukan lewat mesin pencari, tampil rapi saat dibagikan, dan nyaman untuk menjelajahi banyak produk.',
    solution:
      'E-commerce dengan Next.js App Router: halaman Home dan Detail Produk dirender di server (SSR) dengan meta tag dan gambar Open Graph dinamis, katalog dengan pencarian, filter tag, urutan, dan infinite scroll, serta wishlist untuk pengguna yang login.',
    role:
      'Fullstack Developer, dikerjakan sendiri: REST API dengan Next.js Route Handlers dan MongoDB Atlas untuk register/login, daftar produk (pencarian, filter tag, urutan, pagination), dan wishlist; autentikasi JWT di cookie, hashing password bcrypt, dan validasi Zod; proteksi API dan halaman wishlist lewat middleware Next.js; katalog dengan pencarian debounce dan infinite scroll, responsif dengan Tailwind CSS.',
    result:
      'Toko berjalan live di dapu-co.vercel.app. Halaman produk dirender di server sehingga bisa diindeks mesin pencari dan menampilkan preview yang rapi saat link-nya dibagikan.',
    displayOrder: 2,
  },
  {
    title: 'Kataflase Impostor Word Game',
    summary: 'Game tebak kata multiplayer real-time dengan kata, petunjuk, dan rekap buatan AI. Dikerjakan tim 3 developer.',
    description:
      'Pemain bergabung ke room, memberi petunjuk secara bergiliran, lalu voting untuk menebak siapa impostor-nya. Seluruh permainan tersinkron secara real-time.',
    techStack: ['React', 'React Router', 'Redux Toolkit', 'Tailwind CSS', 'daisyUI', 'Socket.IO', 'Axios', 'Vercel'],
    imageUrl: '/images/projects/kataflase.jpg',
    demoUrl: 'https://kataflase.dipatipaw.web.id',
    repoUrl: null,
    problem:
      'Game sosial seperti impostor menuntut semua pemain melihat keadaan permainan yang sama pada saat yang sama, termasuk ketika ada pemain yang me-refresh halaman.',
    solution:
      'Komunikasi real-time lewat Socket.IO, sesi yang bisa dilanjutkan setelah refresh, dan timer ronde yang mengikuti deadline dari server sehingga semua pemain tetap sinkron.',
    role:
      'Frontend Developer: membangun halaman Home, Room, dan Result serta tampilan lobby, clue, dan voting yang responsif; game context untuk koneksi Socket.IO, melanjutkan sesi setelah refresh, dan aksi pemain; timer hitung mundur yang sinkron dengan server; maskot SVG animasi dengan state berbeda di tiap fase permainan.',
    result: 'Game berjalan live di kataflase.dipatipaw.web.id dan bisa dimainkan bersama teman secara real-time.',
    displayOrder: 3,
  },
];

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'Projects',
      projects.map((project) => ({ ...project, createdAt: now, updatedAt: now }))
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Projects', null, {});
  },
};
