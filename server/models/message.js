const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define('Message', {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notNull: { msg: 'Nama wajib diisi' }, notEmpty: { msg: 'Nama wajib diisi' } },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Email wajib diisi' }, isEmail: { msg: 'Format email tidak valid' } },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notNull: { msg: 'Pesan wajib diisi' }, len: { args: [10, 2000], msg: 'Pesan harus 10–2000 karakter' } },
    },
  });
