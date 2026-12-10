import { servicoRepository } from '../repositories/servicoRepository.js';

// 1. Importamos as nossas classes de erro customizadas
import { ErroDeValidacao, ErroNaoEncontrado } from '../errors/errosDoSistema.js';

function validarDadosServico({ nome, descricao, preco, duracao_minutos, categoria }) {
  // Regex para garantir a presença de pelo menos uma letra
  const possuiLetras = /[a-zA-ZÀ-ÿ]/;

  // 1. Nome
  if (!nome || typeof nome !== 'string' || nome.trim().length < 3 || !possuiLetras.test(nome)) {
    throw new ErroDeValidacao('O campo "nome" é obrigatório, deve ter no mínimo 3 caracteres e conter letras.');
  }

  // 2. Descrição
  if (!descricao || typeof descricao !== 'string' || descricao.trim().length < 5 || !possuiLetras.test(descricao)) {
    throw new ErroDeValidacao('O campo "descricao" é obrigatório, deve ter no mínimo 5 caracteres e conter texto válido.');
  }

  // 3. Preço
  if (preco === undefined || typeof preco !== 'number' || preco < 10) {
    throw new ErroDeValidacao('O preço deve ser um valor numérico de no mínimo R$ 10,00.');
  }

  // 4. Duração
  if (!duracao_minutos || typeof duracao_minutos !== 'number' || duracao_minutos < 15) {
    throw new ErroDeValidacao('A duração mínima para um procedimento de estética é de 15 minutos.');
  }

  // 5. Categoria (BARRARÁ O '1' OU TEXTOS COM MENOS DE 3 LETRAS)
  if (!categoria || typeof categoria !== 'string' || categoria.trim().length < 3 || !possuiLetras.test(categoria)) {
    throw new ErroDeValidacao('O campo "categoria" é obrigatório e deve ter no mínimo 3 letras (ex: Facial, Corporal).');
  }
}

export const servicoService = {
  // 1. Listar todos os serviços
  listarTodos: () => {
    return servicoRepository.listarTodos();
  },

  // 2. Buscar um serviço pelo ID (Lança ErroNaoEncontrado -> HTTP 404)
  buscarPorId: (id) => {
    const servico = servicoRepository.buscarPorId(id);
    if (!servico) {
      throw new ErroNaoEncontrado(`Serviço com ID ${id} não foi encontrado.`);
    }
    return servico;
  },

  // 3. Criar um novo serviço (Aplica as validações primeiro)
  criar: (dados) => {
    validarDadosServico(dados);
    const novoId = servicoRepository.criar(dados);
    return servicoRepository.buscarPorId(novoId);
  },

  // 4. Atualizar um serviço existente
  atualizar: (id, dados) => {
    servicoService.buscarPorId(id);
    validarDadosServico(dados);
    servicoRepository.atualizar(id, dados);
    return servicoRepository.buscarPorId(id);
  },

  // 5. Remover um serviço pelo ID
  remover: (id) => {
    servicoService.buscarPorId(id);
    servicoRepository.remover(id);
    return { mensagem: `Serviço com ID ${id} foi removido com sucesso.` };
  }
};