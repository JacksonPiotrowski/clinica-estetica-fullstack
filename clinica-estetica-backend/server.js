// Ponto de entrada: Inicialização do servidor Node.js e escuta da porta Express

import 'dotenv/config';
import app from './src/app.js';

const PORTA = process.env.PORT || 3000;

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000" );
});