const jwt = require('jsonwebtoken');
const { Admin } = require('../models');
const HttpError = require('../utils/httpError');

module.exports = async function authenticate(req, res, next) {
  try {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new HttpError(401, 'Silakan login terlebih dahulu');
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findByPk(payload.id);
    if (!admin) throw new HttpError(401, 'Akun tidak ditemukan');

    req.admin = admin;
    next();
  } catch (error) {
    next(error);
  }
};
