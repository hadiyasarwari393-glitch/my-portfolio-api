const express = require('express');
const controller = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validateProfile, controller.create);
router.put('/:id', validateProfile, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
