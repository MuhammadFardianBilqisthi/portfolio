const router = require('express').Router();
const { Skill } = require('../models');
const controller = require('../controllers/skillController');
const authenticate = require('../middlewares/authenticate');
const findById = require('../middlewares/findById');

const findSkill = findById(Skill, 'Skill');

router.get('/', controller.getAll);
router.post('/', authenticate, controller.create);
router.put('/:id', authenticate, findSkill, controller.update);
router.delete('/:id', authenticate, findSkill, controller.remove);

module.exports = router;
