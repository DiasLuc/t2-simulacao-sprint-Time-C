const usuarios = require('../../Database/usuarios.json');

module.exports = {
  getByEmail: (email) => usuarios.find(u => u.email === email),
  getAll: () => usuarios
};
