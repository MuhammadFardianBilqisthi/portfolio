// Test API end-to-end memakai test runner bawaan Node (node:test) dan fetch, tanpa library tambahan.
// Berjalan di database terpisah (DB_NAME + "_test"); jalankan dengan: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET ||= 'rahasia-khusus-test';
const app = require('../app');
const { sequelize, Admin } = require('../models');

let server;
let baseUrl;
let token;

async function request(method, path, { body, auth = false, rawBody } = {}) {
  const headers = {};
  if (body || rawBody) headers['Content-Type'] = 'application/json';
  if (auth) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(baseUrl + path, { method, headers, body: rawBody ?? (body && JSON.stringify(body)) });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

before(async () => {
  if (!sequelize.config.database.endsWith('_test')) {
    throw new Error('Test harus dijalankan dengan NODE_ENV=test agar database development tidak terhapus');
  }
  await sequelize.sync({ force: true }); // buat ulang semua tabel kosong
  await Admin.create({ email: 'admin@test.com', password: 'password123' });
  server = app.listen(0); // port acak yang kosong
  baseUrl = `http://localhost:${server.address().port}`;
});

after(async () => {
  server.close();
  await sequelize.close();
});

test('GET /health melaporkan database terhubung', async () => {
  const res = await request('GET', '/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.database, 'connected');
});

test('POST /auth/login menolak body kosong dan password salah', async () => {
  const empty = await request('POST', '/auth/login', { body: {} });
  assert.equal(empty.status, 400);

  const wrong = await request('POST', '/auth/login', { body: { email: 'admin@test.com', password: 'salah' } });
  assert.equal(wrong.status, 401);
  assert.equal(wrong.body.error.message, 'Email atau password salah');
});

test('POST /auth/login berhasil (email tidak peka huruf besar) dan tidak mengirim hash password', async () => {
  const res = await request('POST', '/auth/login', { body: { email: 'ADMIN@test.com', password: 'password123' } });
  assert.equal(res.status, 200);
  assert.ok(res.body.data.token);
  assert.equal(res.body.data.admin.password, undefined);
  token = res.body.data.token;
});

test('endpoint admin menolak request tanpa token atau dengan token palsu', async () => {
  assert.equal((await request('POST', '/projects', { body: {} })).status, 401);
  assert.equal((await request('GET', '/messages')).status, 401);

  const res = await fetch(`${baseUrl}/messages`, { headers: { Authorization: 'Bearer token-palsu' } });
  assert.equal(res.status, 401);
});

test('POST /projects mengembalikan error per field untuk data tidak valid', async () => {
  const res = await request('POST', '/projects', { auth: true, body: { title: '', demoUrl: 'bukan-url', techStack: [] } });
  assert.equal(res.status, 400);
  const fields = res.body.error.details.map((detail) => detail.field);
  assert.deepEqual(fields.sort(), ['demoUrl', 'summary', 'techStack', 'title']);
});

test('CRUD proyek: buat, baca, ubah, hapus', async () => {
  const created = await request('POST', '/projects', {
    auth: true,
    body: { id: 999, title: 'Proyek Test', summary: 'Ringkasan', techStack: ['React', ' '], demoUrl: '' },
  });
  assert.equal(created.status, 201);
  assert.notEqual(created.body.data.id, 999, 'id dari client harus diabaikan');
  assert.deepEqual(created.body.data.techStack, ['React'], 'item kosong di techStack dibuang');
  assert.equal(created.body.data.demoUrl, null, 'string kosong disimpan sebagai null');
  const { id } = created.body.data;

  const list = await request('GET', '/projects');
  assert.equal(list.status, 200);
  assert.equal(list.body.data.length, 1);

  const updated = await request('PUT', `/projects/${id}`, { auth: true, body: { title: 'Proyek Diubah' } });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.title, 'Proyek Diubah');
  assert.equal(updated.body.data.summary, 'Ringkasan', 'field yang tidak dikirim tetap');

  assert.equal((await request('DELETE', `/projects/${id}`, { auth: true })).status, 204);
  assert.equal((await request('GET', `/projects/${id}`)).status, 404);
});

test('GET /projects/:id membalas 404 untuk id yang tidak valid', async () => {
  const res = await request('GET', '/projects/abc');
  assert.equal(res.status, 404);
  assert.equal(res.body.error.message, 'Proyek tidak ditemukan');
});

test('POST /skills memvalidasi kategori', async () => {
  const invalid = await request('POST', '/skills', { auth: true, body: { name: 'Docker', category: 'devops' } });
  assert.equal(invalid.status, 400);

  const valid = await request('POST', '/skills', { auth: true, body: { name: 'Docker', category: 'Tools', icon: 'docker' } });
  assert.equal(valid.status, 201);
  assert.equal(valid.body.data.category, 'tools');
});

test('pesan kontak: validasi, simpan, lihat (admin), hapus', async () => {
  const invalid = await request('POST', '/messages', { body: { name: '', email: 'x', content: 'pendek' } });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.error.details.length, 3);

  const created = await request('POST', '/messages', {
    body: { name: 'Rina', email: 'rina@perusahaan.com', content: 'Halo, kami tertarik dengan profil Anda.' },
  });
  assert.equal(created.status, 201);

  const list = await request('GET', '/messages', { auth: true });
  assert.equal(list.body.data.length, 1);

  assert.equal((await request('DELETE', `/messages/${created.body.data.id}`, { auth: true })).status, 204);
});

test('format error konsisten untuk endpoint tidak dikenal dan JSON rusak', async () => {
  const notFound = await request('GET', '/tidak-ada');
  assert.equal(notFound.status, 404);
  assert.ok(notFound.body.error.message);

  const badJson = await request('POST', '/auth/login', { rawBody: '{rusak' });
  assert.equal(badJson.status, 400);
  assert.equal(badJson.body.error.message, 'Format JSON tidak valid');
});
