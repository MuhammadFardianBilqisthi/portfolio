'use strict';
require('dotenv').config();
const bcrypt = require('bcryptjs');

// bulkInsert tidak menjalankan hook model, jadi password di-hash manual di sini
module.exports = {
  async up(queryInterface) {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('ADMIN_EMAIL dan ADMIN_PASSWORD wajib diisi di .env');
    }
    const now = new Date();
    await queryInterface.bulkInsert('Admins', [
      { email: ADMIN_EMAIL.toLowerCase().trim(), password: await bcrypt.hash(ADMIN_PASSWORD, 10), createdAt: now, updatedAt: now },
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Admins', null, {});
  },
};
