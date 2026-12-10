// Camada de Rotas: Mapeamento dos endpoints HTTP (GET, POST, PUT, DELETE)

import { Router } from 'express';
import { servicoController } from '../controllers/servicoController.js';

const router = Router();

// Mapeamento das rotas relativas
router.get('/', servicoController.listarTodos);
router.post('/', servicoController.criar);
router.get('/:id', servicoController.buscarPorId);
router.put('/:id', servicoController.atualizar);
router.delete('/:id', servicoController.remover);

export default router;
