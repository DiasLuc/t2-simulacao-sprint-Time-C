const express = require('express');
const router = express.Router();
const agendamentoController = require('../controllers/agendamentoController');
const auth = require('../middleware/auth');

router.get('/', auth, agendamentoController.getAll);
router.post('/', auth, agendamentoController.create);
router.delete('/:id', auth, agendamentoController.delete);

module.exports = router;
