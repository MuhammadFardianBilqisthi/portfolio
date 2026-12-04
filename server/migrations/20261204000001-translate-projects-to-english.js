'use strict';

// Migrasi data: menerjemahkan teks proyek bawaan seeder dari bahasa Indonesia ke bahasa Inggris.
// Sebuah kolom hanya diganti jika isinya masih persis sama dengan teks Indonesia asli dari seeder,
// sehingga teks yang sudah diedit lewat panel admin tidak tertimpa. Aman dijalankan di database mana pun.
const CHANGES = [
  {
    "title": "BigFam Cake Pre-order App",
    "field": "summary",
    "id": "Aplikasi pre-order toko kue dengan rekomendasi kue berbasis AI dan pembayaran online, dibangun sendiri.",
    "en": "A cake shop pre-order app with AI-powered cake recommendations and online payments, built solo."
  },
  {
    "title": "BigFam Cake Pre-order App",
    "field": "description",
    "id": "Pelanggan memesan kue secara pre-order, mendapat rekomendasi kue dari katalog sesuai acara, jumlah tamu, dan budget, lalu membayar online. Admin mengelola produk dan pesanan dari dashboard terpisah.",
    "en": "Customers pre-order cakes, get recommendations from the catalog based on the occasion, guest count, and budget, then pay online. Admins manage products and orders from a separate dashboard."
  },
  {
    "title": "BigFam Cake Pre-order App",
    "field": "problem",
    "id": "Pelanggan toko kue sering bingung memilih kue yang pas untuk acaranya, sementara pemesanan pre-order dan pembayaran masih diurus secara manual.",
    "en": "Cake shop customers often struggle to pick the right cake for their event, while pre-orders and payments were still handled manually."
  },
  {
    "title": "BigFam Cake Pre-order App",
    "field": "solution",
    "id": "Web app pre-order dengan katalog produk, rekomendasi kue dari Gemini API berdasarkan acara, jumlah tamu, dan budget, login dengan Google, serta pembayaran online lewat Midtrans Snap.",
    "en": "A pre-order web app with a product catalog, cake recommendations from the Gemini API based on occasion, guest count, and budget, Google sign-in, and online payments via Midtrans Snap."
  },
  {
    "title": "BigFam Cake Pre-order App",
    "field": "role",
    "id": "Fullstack Developer, dikerjakan sendiri: REST API dengan Express, Sequelize, dan PostgreSQL untuk CRUD produk, pre-order, dan riwayat pesanan; Google OAuth dengan JWT serta otorisasi admin dan customer; integrasi Midtrans Snap (sandbox) dengan verifikasi webhook; client React (Vite), Redux Toolkit, React Router, dan Tailwind CSS.",
    "en": "Fullstack Developer, solo project: REST API with Express, Sequelize, and PostgreSQL for product CRUD, pre-orders, and order history; Google OAuth with JWT plus admin and customer authorization; Midtrans Snap (sandbox) integration with webhook verification; React (Vite) client with Redux Toolkit, React Router, and Tailwind CSS."
  },
  {
    "title": "BigFam Cake Pre-order App",
    "field": "result",
    "id": "Aplikasi berjalan live di bigfam.web.id, dengan API di AWS EC2 dan client di Vercel. Seluruh alur dari rekomendasi AI sampai pembayaran bisa dicoba langsung.",
    "en": "The app is live at bigfam.web.id, with the API on AWS EC2 and the client on Vercel. The entire flow, from AI recommendations to payment, can be tried out directly."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "summary",
    "id": "Toko online kopi Arabika Gayo dengan pencarian produk, infinite scroll, dan wishlist, dibangun sendiri.",
    "en": "An online store for Gayo Arabica coffee with product search, infinite scroll, and a wishlist, built solo."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "description",
    "id": "Pengunjung bisa mencari dan memfilter katalog kopi, menggulir produk tanpa pindah halaman, lalu menyimpan produk favorit ke wishlist setelah login. Halaman utama dan detail produk dirender di server agar mudah ditemukan mesin pencari.",
    "en": "Visitors can search and filter the coffee catalog, scroll through products without changing pages, and save favorites to a wishlist after logging in. The home and product detail pages are server-rendered so search engines can find them easily."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "problem",
    "id": "Toko kopi lokal butuh etalase online sendiri yang mudah ditemukan lewat mesin pencari, tampil rapi saat dibagikan, dan nyaman untuk menjelajahi banyak produk.",
    "en": "A local coffee shop needed its own online storefront that is easy to find through search engines, looks good when shared, and is comfortable for browsing many products."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "solution",
    "id": "E-commerce dengan Next.js App Router: halaman Home dan Detail Produk dirender di server (SSR) dengan meta tag dan gambar Open Graph dinamis, katalog dengan pencarian, filter tag, urutan, dan infinite scroll, serta wishlist untuk pengguna yang login.",
    "en": "An e-commerce site with the Next.js App Router: server-rendered (SSR) Home and Product Detail pages with dynamic meta tags and Open Graph images, a catalog with search, tag filters, sorting, and infinite scroll, plus a wishlist for logged-in users."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "role",
    "id": "Fullstack Developer, dikerjakan sendiri: REST API dengan Next.js Route Handlers dan MongoDB Atlas untuk register/login, daftar produk (pencarian, filter tag, urutan, pagination), dan wishlist; autentikasi JWT di cookie, hashing password bcrypt, dan validasi Zod; proteksi API dan halaman wishlist lewat middleware Next.js; katalog dengan pencarian debounce dan infinite scroll, responsif dengan Tailwind CSS.",
    "en": "Fullstack Developer, solo project: REST API with Next.js Route Handlers and MongoDB Atlas for register/login, product listing (search, tag filters, sorting, pagination), and wishlist; JWT authentication in cookies, bcrypt password hashing, and Zod validation; API and wishlist page protection via Next.js middleware; a responsive catalog with debounced search and infinite scroll using Tailwind CSS."
  },
  {
    "title": "Dapu.co Coffee E-commerce",
    "field": "result",
    "id": "Toko berjalan live di dapu-co.vercel.app. Halaman produk dirender di server sehingga bisa diindeks mesin pencari dan menampilkan preview yang rapi saat link-nya dibagikan.",
    "en": "The store is live at dapu-co.vercel.app. Product pages are server-rendered, so they can be indexed by search engines and show a clean preview when the link is shared."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "summary",
    "id": "Game tebak kata multiplayer real-time dengan kata, petunjuk, dan rekap buatan AI. Dikerjakan tim 3 developer.",
    "en": "A real-time multiplayer word-guessing game with AI-generated words, clues, and recaps. Built by a team of 3 developers."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "description",
    "id": "Pemain bergabung ke room, memberi petunjuk secara bergiliran, lalu voting untuk menebak siapa impostor-nya. Seluruh permainan tersinkron secara real-time.",
    "en": "Players join a room, take turns giving clues, then vote to guess who the impostor is. The whole game stays in sync in real time."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "problem",
    "id": "Game sosial seperti impostor menuntut semua pemain melihat keadaan permainan yang sama pada saat yang sama, termasuk ketika ada pemain yang me-refresh halaman.",
    "en": "Social games like impostor require every player to see the same game state at the same time, including when a player refreshes the page."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "solution",
    "id": "Komunikasi real-time lewat Socket.IO, sesi yang bisa dilanjutkan setelah refresh, dan timer ronde yang mengikuti deadline dari server sehingga semua pemain tetap sinkron.",
    "en": "Real-time communication via Socket.IO, sessions that resume after a refresh, and round timers that follow the server deadline so all players stay in sync."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "role",
    "id": "Frontend Developer: membangun halaman Home, Room, dan Result serta tampilan lobby, clue, dan voting yang responsif; game context untuk koneksi Socket.IO, melanjutkan sesi setelah refresh, dan aksi pemain; timer hitung mundur yang sinkron dengan server; maskot SVG animasi dengan state berbeda di tiap fase permainan.",
    "en": "Frontend Developer: built the Home, Room, and Result pages plus responsive lobby, clue, and voting views; a game context for the Socket.IO connection, session resume after refresh, and player actions; a countdown timer synced with the server; an animated SVG mascot with different states for each game phase."
  },
  {
    "title": "Kataflase Impostor Word Game",
    "field": "result",
    "id": "Game berjalan live di kataflase.dipatipaw.web.id dan bisa dimainkan bersama teman secara real-time.",
    "en": "The game is live at kataflase.dipatipaw.web.id and can be played with friends in real time."
  }
];

async function apply(queryInterface, from, to) {
  for (const change of CHANGES) {
    await queryInterface.bulkUpdate(
      'Projects',
      { [change.field]: change[to], updatedAt: new Date() },
      { title: change.title, [change.field]: change[from] }
    );
  }
}

module.exports = {
  async up(queryInterface) {
    await apply(queryInterface, 'id', 'en');
  },
  async down(queryInterface) {
    await apply(queryInterface, 'en', 'id');
  },
};
