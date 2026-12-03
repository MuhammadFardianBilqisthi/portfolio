const router = require('express').Router();
const { Message } = require('../models');
const controller = require('../controllers/messageController');
const authenticate = require('../middlewares/authenticate');
const findById = require('../middlewares/findById');
const rateLimit = require('../middlewares/rateLimit');

const messageLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: 'Terlalu banyak pesan terkirim, coba lagi nanti',
});

router.post('/', messageLimiter, controller.create);
router.get('/', authenticate, controller.getAll);
router.delete('/:id', authenticate, findById(Message, 'Pesan'), controller.remove);

module.exports = router;
