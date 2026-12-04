const router = require('express').Router();
const { Project } = require('../models');
const controller = require('../controllers/projectController');
const authenticate = require('../middlewares/authenticate');
const findById = require('../middlewares/findById');

const findProject = findById(Project, 'Project');

router.get('/', controller.getAll);
router.get('/:id', findProject, controller.getOne);
router.post('/', authenticate, controller.create);
router.put('/:id', authenticate, findProject, controller.update);
router.delete('/:id', authenticate, findProject, controller.remove);

module.exports = router;
