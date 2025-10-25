const agendamentoService = require('../services/agendamentoService');
const salaService = require('../services/salaService');

exports.getAll = (req, res) => {
  res.json(agendamentoService.getAll());
};

exports.create = (req, res) => {
  const { salaId, responsavel, inicio, fim } = req.body;
  if (!salaId || !responsavel || !inicio || !fim) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }
  const sala = salaService.getAll().find(s => s.id === salaId);
  if (!sala) return res.status(404).json({ error: 'Sala não encontrada.' });
  try {
    const agendamento = agendamentoService.create(salaId, responsavel, inicio, fim);
    return res.status(201).json(agendamento);
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ error: err.message });
  }
};

exports.delete = (req, res) => {
  const { id } = req.params;
  const agendamento = agendamentoService.delete(Number(id));
  if (!agendamento) return res.status(404).json({ error: 'Agendamento não encontrado.' });
  res.json(agendamento);
};
