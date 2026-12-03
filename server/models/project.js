const { DataTypes } = require('sequelize');

const optionalUrl = { isUrl: { msg: 'URL tidak valid' } };

module.exports = (sequelize) =>
  sequelize.define('Project', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Judul wajib diisi' }, notEmpty: { msg: 'Judul wajib diisi' } },
    },
    summary: {
      type: DataTypes.STRING(300),
      allowNull: false,
      validate: { notNull: { msg: 'Ringkasan wajib diisi' }, notEmpty: { msg: 'Ringkasan wajib diisi' } },
    },
    description: { type: DataTypes.TEXT },
    techStack: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
      validate: {
        notNull: { msg: 'Tech stack minimal berisi satu teknologi' },
        isNonEmptyList(value) {
          if (!Array.isArray(value) || value.length === 0) {
            throw new Error('Tech stack minimal berisi satu teknologi');
          }
        },
      },
    },
    imageUrl: { type: DataTypes.STRING },
    demoUrl: { type: DataTypes.STRING, validate: optionalUrl },
    repoUrl: { type: DataTypes.STRING, validate: optionalUrl },
    // Studi kasus
    problem: { type: DataTypes.TEXT },
    solution: { type: DataTypes.TEXT },
    role: { type: DataTypes.TEXT },
    result: { type: DataTypes.TEXT },
    displayOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  });
