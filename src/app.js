const express = require('express');
const salaRoutes = require('./routes/salaRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const agendamentoRoutes = require('./routes/agendamentoRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../recursos/swagger.json');

const app = express();
app.use(express.json());

app.use('/api/salas', salaRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/agendamentos', agendamentoRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.send('API de Agendamento de Salas de Reunião');
});

module.exports = app;
