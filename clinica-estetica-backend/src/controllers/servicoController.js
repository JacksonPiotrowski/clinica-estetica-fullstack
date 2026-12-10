// Controller: Garçom da API - Recebe os pedidos do Front-end e devolve a resposta com o status correto (200, 201, 400, 404)

import { servicoService } from '../services/servicoService.js';

export const servicoController = {
  // 1. GET /servicos - Listar todos os serviços
  listarTodos: (req, res, next) => {
    try {
      const servicos = servicoService.listarTodos();
      return res.status(200).json(servicos);
    } catch (erro) {
      next(erro); // Passa o erro para o middleware de tratamento de erros
    }
  },

  // 2. GET /servicos/:id - Buscar um serviço pelo ID
  buscarPorId: (req, res, next) => {
    try {
      const { id } = req.params;
      const servico = servicoService.buscarPorId(Number(id));
      return res.status(200).json(servico);
    } catch (erro) {
      next(erro); // Passa o erro para o middleware de tratamento de erros  
    }
  },

  // 3. POST /servicos - Cadastrar um novo serviço
  criar: (req, res, next) => {
    try {
      const novoServico = servicoService.criar(req.body);
      return res.status(201).json(novoServico);
    } catch (erro) {
      next(erro); // Passa o erro para o middleware de tratamento de erros
    }
    
  },

  // 4. PUT /servicos/:id - Atualizar um serviço existente
  atualizar: (req, res, next) => {
    try {
      const { id } = req.params;
      const servicoAtualizado = servicoService.atualizar(Number(id), req.body);
      return res.status(200).json(servicoAtualizado);
    } catch (erro) {
      next(erro); // Passa o erro para o middleware de tratamento de erros      
    }
  },

  // 5. DELETE /servicos/:id - Remover um serviço pelo ID
  remover: (req, res, next) => {
    try {   
      const { id } = req.params;
      const resultado = servicoService.remover(Number(id));
      return res.status(200).json(resultado);
    } catch (erro) {
      next(erro); // Passa o erro para o middleware de tratamento de erros
    }
  }
};