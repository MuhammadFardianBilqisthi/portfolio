const router = require('express').Router();

router.use('/auth', require('./authRoutes'));
router.use('/projects', require('./projectRoutes'));
router.use('/skills', require('./skillRoutes'));
router.use('/messages', require('./messageRoutes'));

module.exports = router;
