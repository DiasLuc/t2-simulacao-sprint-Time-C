const usuarioService = require('../services/usuarioService');
const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
  const { email, senha } = req.body;
  const usuario = usuarioService.getByEmail(email);
  if (!usuario || usuario.senha !== senha) {
    return res.status(401).json({ error: 'Credenciais inválidas.' });
  }
  const token = jwt.sign({ email: usuario.email }, 'segredo', { expiresIn: '1h' });
  res.json({ token });
};
