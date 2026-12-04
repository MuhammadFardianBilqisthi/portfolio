const { DataTypes } = require('sequelize');

module.exports = (sequelize) =>
  sequelize.define('Message', {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notNull: { msg: 'Name is required' }, notEmpty: { msg: 'Name is required' } },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: 'Email is required' }, isEmail: { msg: 'Invalid email format' } },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notNull: { msg: 'Message is required' }, len: { args: [10, 2000], msg: 'Message must be 10–2000 characters' } },
    },
  });
