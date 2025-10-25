let agendamentos = [];
let nextId = 1;

module.exports = {
  getAll: () => agendamentos,
  create: (salaId, responsavel, inicio, fim) => {
    const agendamento = { id: nextId++, salaId, responsavel, inicio, fim };
    agendamentos.push(agendamento);
    return agendamento;
  },
  delete: (id) => {
    const idx = agendamentos.findIndex(a => a.id === id);
    if (idx !== -1) {
      return agendamentos.splice(idx, 1)[0];
    }
    return null;
  }
};
