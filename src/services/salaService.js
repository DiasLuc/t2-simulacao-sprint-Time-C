const salas = require('../../Database/salas.json');
let nextId = salas.length ? Math.max(...salas.map(s => s.id)) + 1 : 1;

module.exports = {
  getAll: () => salas,
  create: (nome) => {
    const sala = { id: nextId++, nome };
    salas.push(sala);
    return sala;
  },
  delete: (id) => {
    const idx = salas.findIndex(s => s.id === id);
    if (idx !== -1) {
      return salas.splice(idx, 1)[0];
    }
    return null;
  }
};
