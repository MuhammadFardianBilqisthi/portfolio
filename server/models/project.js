const { DataTypes } = require('sequelize');

const optionalUrl = { isUrl: { msg: 'Invalid URL' } };

module.exports = (sequelize) =>
  sequelize.define('Project', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Title is required' }, notEmpty: { msg: 'Title is required' } },
    },
    summary: {
      type: DataTypes.STRING(300),
      allowNull: false,
      validate: { notNull: { msg: 'Summary is required' }, notEmpty: { msg: 'Summary is required' } },
    },
    description: { type: DataTypes.TEXT },
    techStack: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
      validate: {
        notNull: { msg: 'Tech stack must contain at least one technology' },
        isNonEmptyList(value) {
          if (!Array.isArray(value) || value.length === 0) {
            throw new Error('Tech stack must contain at least one technology');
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
