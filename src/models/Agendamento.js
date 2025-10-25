class Agendamento {
  constructor(id, salaId, responsavel, inicio, fim) {
    this.id = id;
    this.salaId = salaId;
    this.responsavel = responsavel;
    this.inicio = inicio;
    this.fim = fim;
  }
}

module.exports = Agendamento;
