const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize) => {
  const Admin = sequelize.define(
    'Admin',
    {
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: { msg: 'Email sudah terdaftar' },
        set(value) {
          this.setDataValue('email', String(value).toLowerCase().trim());
        },
        validate: { isEmail: { msg: 'Format email tidak valid' } },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { len: { args: [8, 100], msg: 'Password minimal 8 karakter' } },
      },
    },
    {
      hooks: {
        beforeSave: async (admin) => {
          if (admin.changed('password')) {
            admin.password = await bcrypt.hash(admin.password, 10);
          }
        },
      },
    }
  );

  Admin.prototype.checkPassword = function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password);
  };

  // Jangan pernah kirim hash password ke client
  Admin.prototype.toJSON = function () {
    const { password, ...rest } = this.get();
    return rest;
  };

  return Admin;
};
