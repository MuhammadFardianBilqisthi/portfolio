const { DataTypes } = require('sequelize');

const SKILL_CATEGORIES = ['frontend', 'backend', 'database', 'tools'];

module.exports = (sequelize) => {
  const Skill = sequelize.define('Skill', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Skill name is required' }, notEmpty: { msg: 'Skill name is required' } },
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Category is required' },
        isIn: { args: [SKILL_CATEGORIES], msg: `Category must be one of: ${SKILL_CATEGORIES.join(', ')}` },
      },
    },
    // Slug ikon dari simpleicons.org, contoh: "react", "nodedotjs"
    icon: { type: DataTypes.STRING },
    displayOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  });

  Skill.CATEGORIES = SKILL_CATEGORIES;
  return Skill;
};
