const { DataTypes } = require('sequelize');

const SKILL_CATEGORIES = ['frontend', 'backend', 'database', 'tools'];

module.exports = (sequelize) => {
  const Skill = sequelize.define('Skill', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Nama skill wajib diisi' }, notEmpty: { msg: 'Nama skill wajib diisi' } },
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Kategori wajib diisi' },
        isIn: { args: [SKILL_CATEGORIES], msg: `Kategori harus salah satu dari: ${SKILL_CATEGORIES.join(', ')}` },
      },
    },
    // Slug ikon dari simpleicons.org, contoh: "react", "nodedotjs"
    icon: { type: DataTypes.STRING },
    displayOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  });

  Skill.CATEGORIES = SKILL_CATEGORIES;
  return Skill;
};
