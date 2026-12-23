const express = require('express');
const controller = require('../controllers/skillController');
const validateSkill = require('../middleware/validateSkill');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validateSkill, controller.create);
router.put('/:id', validateSkill, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
