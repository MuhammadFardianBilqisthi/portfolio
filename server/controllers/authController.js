const jwt = require('jsonwebtoken');
const { Admin } = require('../models');
const HttpError = require('../utils/httpError');

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      throw new HttpError(400, 'Email and password are required');
    }

    const admin = await Admin.findOne({ where: { email: String(email).toLowerCase().trim() } });
    // Pesan sama untuk email atau password salah, agar email admin tidak bisa ditebak
    if (!admin || !(await admin.checkPassword(String(password)))) {
      throw new HttpError(401, 'Invalid email or password');
    }

    const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });
    res.json({ data: { token, admin } });
  } catch (error) {
    next(error);
  }
}

module.exports = { login };
