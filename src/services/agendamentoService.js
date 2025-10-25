let agendamentos = [];
let nextId = 1;

function isOverlap(startA, endA, startB, endB) {
  // Overlap if startA < endB && startB < endA
  return startA < endB && startB < endA;
}

module.exports = {
  getAll: () => agendamentos,
  create: (salaId, responsavel, inicio, fim) => {
    const inicioDate = new Date(inicio);
    const fimDate = new Date(fim);

    if (isNaN(inicioDate.getTime()) || isNaN(fimDate.getTime())) {
      const err = new Error('Datas inválidas.');
      err.status = 400;
      throw err;
    }

    if (inicioDate >= fimDate) {
      const err = new Error('A data de início deve ser anterior à data de fim.');
      err.status = 400;
      throw err;
    }

    // Verifica se já existe agendamento na mesma sala com sobreposição
    const conflito = agendamentos.find(a => {
      if (a.salaId !== salaId) return false;
      const aInicio = new Date(a.inicio);
      const aFim = new Date(a.fim);
      return isOverlap(inicioDate, fimDate, aInicio, aFim);
    });

    if (conflito) {
      const err = new Error('Conflito de horário: já existe um agendamento nessa sala neste intervalo.');
      err.status = 409; // Conflict
      throw err;
    }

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
