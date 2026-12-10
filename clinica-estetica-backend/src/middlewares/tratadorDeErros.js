import { ErroDeValidacao, ErroNaoEncontrado, ErroDaAplicacao } from '../errors/errosDoSistema.js';

export function tratadorDeErros(erro, req, res, next) {
  // 1. Tratamento de Erros de Validação (Status 400)
  if (erro instanceof ErroDeValidacao) {
    return res.status(400).json({ erro: erro.message });
  }

  // 2. Tratamento de Recurso Não Encontrado (Status 404)
  if (erro instanceof ErroNaoEncontrado) {
    return res.status(404).json({ erro: erro.message });
  }

  // 3. Demais erros customizados da aplicação (Status dinâmico: 404, 400, etc.)
  if (erro instanceof ErroDaAplicacao) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }

  // 4. Erros não previstos (bugs de sintaxe, SQL, etc.)
  console.error('❌ Erro inesperado:', erro);
  return res.status(500).json({ erro: 'Erro interno no servidor.' });
}

