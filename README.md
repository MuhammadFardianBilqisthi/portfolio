# Portofolio Full Stack JavaScript

Website portofolio dengan halaman publik dan panel admin.

- **client/**: React 19 + Vite, React Router, Tailwind CSS v4, Framer Motion
- **server/**: Node.js + Express (MVC), PostgreSQL + Sequelize, JWT + bcryptjs

Fitur: terminal di Hero yang menampilkan respons asli `GET /projects`, mode gelap/terang, filter proyek, halaman studi kasus, formulir kontak tersimpan ke database, dan panel admin (`/admin`) untuk mengelola proyek, skills, dan pesan. Lighthouse: Performance, Accessibility, Best Practices, dan SEO di atas 90 (mobile dan desktop).

## Struktur folder

```
client/
  public/              favicon, og-image.png, cv.pdf, gambar proyek
  scripts/             generator og-image, favicon, dan apple-touch-icon
  src/
    admin/             panel admin (dimuat terpisah / lazy)
    components/        komponen UI dan section halaman utama
    context/           ToastContext
    data/profile.js    DATA PRIBADI: nama, bio, link sosial
    hooks/             useFetch, useTheme, useScrollSpy, useTypewriter
    lib/api.js         pembungkus fetch ke API
    pages/             HomePage, ProjectDetailPage, NotFoundPage
server/
  config/              konfigurasi database
  controllers/         logika tiap endpoint
  middlewares/         authenticate, errorHandler, rateLimit, findById
  migrations/          skema tabel
  models/              Admin, Project, Skill, Message
  routes/              definisi endpoint
  tests/               test API (node:test)
  seeders/             data awal dari CV: 3 proyek, 31 skills, 1 admin
```

## Menjalankan di komputer sendiri

Prasyarat: Node.js 20+ dan PostgreSQL 14+ yang sedang berjalan.

```bash
npm run install:all                 # install dependency server dan client

cp server/.env.example server/.env  # sesuaikan DB_*, JWT_SECRET, ADMIN_*
cp client/.env.example client/.env

npm run setup:db                    # buat database, migrate, dan seed

npm run dev:server                  # terminal 1 → http://localhost:4000
npm run dev:client                  # terminal 2 → http://localhost:5173
```

Cek koneksi API: `http://localhost:4000/health`.

### Menjalankan test

```bash
npm test        # dari root, atau di folder server/
```

Test API memakai test runner bawaan Node (`node:test`) dan `fetch`, tanpa library tambahan. Test berjalan di database terpisah (`DB_NAME` + `_test`, dibuat otomatis), sehingga data development tidak tersentuh. Yang diuji: login, proteksi endpoint admin, validasi, CRUD proyek dan skills, pesan kontak, serta format error.

Perintah database lain (dijalankan di folder `server/`):

| Perintah | Fungsi |
|---|---|
| `npm run db:migrate` | Membuat atau memperbarui tabel |
| `npm run db:seed` | Mengisi data contoh |
| `npm run db:reset` | Menghapus semua tabel lalu migrate dan seed ulang |

### Variabel lingkungan

**server/.env**

| Nama | Keterangan |
|---|---|
| `PORT` | Port API (bawaan 4000) |
| `CLIENT_URL` | Origin frontend yang diizinkan CORS; pisahkan dengan koma jika lebih dari satu |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Koneksi PostgreSQL lokal |
| `DATABASE_URL` | Dipakai saat `NODE_ENV=production` (menggantikan `DB_*`, SSL aktif) |
| `DB_SSL` | Opsional. Isi `false` hanya untuk menguji mode production dengan Postgres lokal tanpa SSL |
| `JWT_SECRET` | String acak panjang; server menolak start jika kosong |
| `JWT_EXPIRES_IN` | Masa berlaku login admin, contoh `1d` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Akun admin yang dibuat oleh seeder |

**client/.env**

| Nama | Keterangan |
|---|---|
| `VITE_API_URL` | Alamat API |
| `VITE_SITE_URL` | Alamat website setelah deploy, untuk canonical dan Open Graph |

## Mengganti data pribadi

Sebelum dibagikan, ganti semua data contoh:

- [ ] `client/src/data/profile.js`: nama, inisial, posisi, pitch, bio, pendidikan, email, GitHub, LinkedIn. Judul halaman dan meta SEO di `index.html` otomatis diisi dari file ini.
- [ ] `npm run generate:assets` di folder `client/`: membuat ulang `og-image.png`, `favicon.svg`, dan `apple-touch-icon.png` dari profile.js (butuh Google Chrome terpasang).
- [ ] `client/public/cv.pdf`: ganti dengan CV asli.
- [x] `client/public/images/profile.webp`: foto profil (rasio 6:7).
- [ ] Proyek dan skills: ubah lewat panel admin, atau edit seeder di `server/seeders/` lalu `npm run db:reset`.
- [ ] `server/.env`: ganti `JWT_SECRET` dan `ADMIN_PASSWORD`.

**Gambar proyek**: gunakan format WebP, lebar sekitar 1200 px, rasio 16:10, ukuran di bawah 200 KB. Simpan di `client/public/images/projects/` lalu isi kolom Gambar di admin dengan path-nya, misalnya `/images/projects/nama-proyek.webp`. Semua gambar di bawah layar pertama sudah memakai lazy loading.

Warna aksen (vermilion) dan font (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) diatur di `client/src/index.css` bagian `@theme`; link font Google ada di `client/index.html`. Jika mengganti warna, cek kontras teks putih di tombol `accent-600` minimal 4.5:1.

## Halaman admin

Buka `/admin` lalu login dengan `ADMIN_EMAIL` dan `ADMIN_PASSWORD` (bawaan: `admin@example.com` / `admin12345`).

- **Proyek**: tambah, ubah, dan hapus. Urutan tampil terkecil muncul paling awal.
- **Skills**: dikelompokkan per kategori; ikon memakai slug dari [simpleicons.org](https://simpleicons.org).
- **Pesan**: lihat pesan dari formulir kontak, balas lewat email, atau hapus.

Token login disimpan di localStorage. Jika token kedaluwarsa atau ditolak server, admin otomatis keluar.

## API

Endpoint admin butuh header `Authorization: Bearer <token>` dari `/auth/login`.

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/auth/login` | publik | Body `{ email, password }`, dibatasi 10 percobaan per 15 menit |
| GET | `/projects` | publik | Urut berdasarkan `displayOrder` |
| GET | `/projects/:id` | publik | |
| POST | `/projects` | admin | Wajib: `title`, `summary`, `techStack` (array) |
| PUT | `/projects/:id` | admin | Kirim hanya field yang diubah |
| DELETE | `/projects/:id` | admin | |
| GET | `/skills` | publik | |
| POST | `/skills` | admin | Wajib: `name`, `category` (`frontend`/`backend`/`database`/`tools`) |
| PUT | `/skills/:id` | admin | |
| DELETE | `/skills/:id` | admin | |
| POST | `/messages` | publik | Body `{ name, email, content }`, dibatasi 5 pesan per jam per IP |
| GET | `/messages` | admin | Terbaru di atas |
| DELETE | `/messages/:id` | admin | |

**Format respons**
- Sukses: `{ "data": ... }`. `DELETE` membalas `204` tanpa body.
- Error: `{ "error": { "message": "...", "details": [{ "field", "message" }] } }`. `details` hanya ada pada error validasi.
- Status: `200`, `201` dibuat, `204` dihapus, `400` data tidak valid, `401` belum login atau token tidak valid, `404` tidak ditemukan, `409` duplikat, `429` terlalu banyak request, `500` kesalahan server.

Contoh:
```bash
TOKEN=$(curl -s -X POST localhost:4000/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"admin12345"}' | node -pe "JSON.parse(require('fs').readFileSync(0)).data.token")
curl -X POST localhost:4000/skills -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"Docker","category":"tools","icon":"docker"}'
```

## Deploy

Kombinasi yang dipakai: **Neon** (PostgreSQL, gratis), **AWS EC2** (server, PM2 + Nginx), **Vercel** (client, subdomain gratis).

> Client di Vercel berjalan di HTTPS, jadi API juga wajib HTTPS (browser memblokir request HTTP dari halaman HTTPS). Tanpa domain sendiri, pakai [sslip.io](https://sslip.io): alamat `api.<IP-dengan-strip>.sslip.io` otomatis mengarah ke IP EC2 dan bisa diberi sertifikat Let's Encrypt.

### 1. Database (Neon)

Buat project di [neon.tech](https://neon.tech), lalu salin connection string (format `postgresql://user:pass@host/db?sslmode=require`). Ini nilai `DATABASE_URL`.

### 2. Server (EC2)

1. Buat instance Ubuntu 24.04 (t2.micro/t3.micro), pasang **Elastic IP** agar IP tidak berubah. Security group: buka port 22 (SSH, sebaiknya hanya IP kamu), 80, dan 443.
2. Masuk lewat SSH lalu pasang Node 22, Nginx, PM2, dan certbot:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs nginx certbot python3-certbot-nginx git
   sudo npm install -g pm2
   ```
3. Ambil kode dan pasang dependensi server:
   ```bash
   git clone https://github.com/USERNAME/REPO.git portfolio
   cd portfolio/server && npm ci
   cp .env.example .env && nano .env
   ```
   Isi `.env`: `NODE_ENV=production`, `DATABASE_URL` dari Neon, `JWT_SECRET` acak (buat dengan `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`), `CLIENT_URL=https://nama-project.vercel.app`, serta `ADMIN_EMAIL` dan `ADMIN_PASSWORD` yang kuat. Nilai `DB_*` boleh dibiarkan.
4. Buat tabel dan data awal (seed cukup sekali), lalu jalankan dengan PM2:
   ```bash
   NODE_ENV=production npm run db:migrate
   NODE_ENV=production npm run db:seed
   pm2 start ecosystem.config.js
   pm2 save && pm2 startup   # jalankan perintah yang dicetak pm2 startup
   ```
5. Pasang Nginx sebagai reverse proxy dan HTTPS (ganti `API_DOMAIN`, misalnya `api.13-250-10-20.sslip.io` untuk IP `13.250.10.20`):
   ```bash
   sudo cp ../deploy/nginx-portfolio-api.conf /etc/nginx/sites-available/portfolio-api
   sudo sed -i 's/API_DOMAIN/api.13-250-10-20.sslip.io/' /etc/nginx/sites-available/portfolio-api
   sudo ln -s /etc/nginx/sites-available/portfolio-api /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d api.13-250-10-20.sslip.io
   ```
6. Cek: `https://API_DOMAIN/health` harus menjawab `{"status":"ok",...}`.

Update kode di kemudian hari: `git pull && npm ci && NODE_ENV=production npm run db:migrate && pm2 reload portfolio-api`.

### 3. Client (Vercel)

1. Import repo di [vercel.com](https://vercel.com/new), set **Root Directory** ke `client` (framework Vite terdeteksi otomatis).
2. Environment variables: `VITE_API_URL=https://API_DOMAIN` dan `VITE_SITE_URL=https://nama-project.vercel.app`, lalu Deploy.
3. `vercel.json` sudah disiapkan agar refresh di `/projects/1` atau `/admin` tidak 404.
4. Kalau alamat Vercel berbeda dari `CLIENT_URL` di server, ubah `.env` di EC2 lalu `pm2 reload portfolio-api --update-env`.

Setelah deploy: buka `/health`, pastikan terminal di hero menampilkan proyek, kirim pesan dari formulir kontak, login ke `/admin`, lalu cek preview link di [opengraph.xyz](https://www.opengraph.xyz).
