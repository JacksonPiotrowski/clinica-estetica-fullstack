import express from 'express';
import cors from 'cors';

// Configuração global do Express: Middlewares de JSON, CORS e roteamento

import servicoRoutes from './routes/servicoRoutes.js';
import { rotaNaoEncontrada } from './middlewares/rotaNaoEncontrada.js';
import { tratadorDeErros } from './middlewares/tratadorDeErros.js';

const app = express();

app.use(cors());
app.use(express.json());

// 2. Rota de teste inicial (GET /)
app.get('/', (req, res) => {
  res.json({ mensagem: 'API da Clínica de Estética rodando com sucesso!' });
});

// 3. Registra as rotas da aplicação
app.use('/servicos', servicoRoutes);

// 4. Captura rotas inexistentes (404) - DEVE vir logo após as rotas
app.use(rotaNaoEncontrada);

// 5. Tratador centralizado de erros - SEMPRE o último middleware!
app.use(tratadorDeErros);

export default app;
