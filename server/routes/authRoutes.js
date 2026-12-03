const router = require('express').Router();
const { login } = require('../controllers/authController');
const rateLimit = require('../middlewares/rateLimit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Terlalu banyak percobaan login, coba lagi dalam 15 menit',
});

router.post('/login', loginLimiter, login);

module.exports = router;
