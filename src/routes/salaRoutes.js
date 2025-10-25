const express = require('express');
const router = express.Router();
const salaController = require('../controllers/salaController');
const auth = require('../middleware/auth');

router.get('/', auth, salaController.getAll);
router.post('/', auth, salaController.create);
router.delete('/:id', auth, salaController.delete);

module.exports = router;
