const salaService = require('../services/salaService');

exports.getAll = (req, res) => {
  res.json(salaService.getAll());
};

exports.create = (req, res) => {
  const { nome } = req.body;
  if (!nome) return res.status(400).json({ error: 'Nome da sala é obrigatório.' });
  const sala = salaService.create(nome);
  res.status(201).json(sala);
};

exports.delete = (req, res) => {
  const { id } = req.params;
  const sala = salaService.delete(Number(id));
  if (!sala) return res.status(404).json({ error: 'Sala não encontrada.' });
  res.json(sala);
};
