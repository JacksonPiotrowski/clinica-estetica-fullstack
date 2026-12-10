export class ErroDaAplicacao extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.name = this.constructor.name;
    this.status = status;
  }
}

export class ErroNaoEncontrado extends ErroDaAplicacao {
  constructor(mensagem = "Recurso não encontrado") {
    super(mensagem, 404);
  }
}

export class ErroDeValidacao extends ErroDaAplicacao {
  constructor(mensagem = "Erro de validação") {
    super(mensagem, 400);
  }
}

export class ErroDeConflito extends ErroDaAplicacao {
  constructor(mensagem = "Conflito com o estado atual dos dados") {
    super(mensagem, 409);
  }
}