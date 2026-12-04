const router = require('express').Router();
const { Message } = require('../models');
const controller = require('../controllers/messageController');
const authenticate = require('../middlewares/authenticate');
const findById = require('../middlewares/findById');
const rateLimit = require('../middlewares/rateLimit');

const messageLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: 'Too many messages sent, please try again later',
});

router.post('/', messageLimiter, controller.create);
router.get('/', authenticate, controller.getAll);
router.delete('/:id', authenticate, findById(Message, 'Message'), controller.remove);

module.exports = router;
