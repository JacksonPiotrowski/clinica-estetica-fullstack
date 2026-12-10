// Banco de Dados: Configuração do SQLite e inserção de dados iniciaisgit status
import { db } from './conexao.js';

const EXEMPLOS = [
  {
    nome: 'Limpeza de Pele Profunda',
    descricao: 'Higienização facial completa com máscara hidratante',
    preco: 150.0,
    duracao_minutos: 60,
    categoria: 'Facial'
  },
  {
    nome: 'Massagem Relaxante',
    descricao: 'Massagem corporal com óleos essenciais para alívio do estresse',
    preco: 180.0,
    duracao_minutos: 50,
    categoria: 'Corporal'
  }
];

// 1. Limpa a tabela e zera o contador do AUTOINCREMENT
db.exec("DELETE FROM servicos");
db.exec("DELETE FROM sqlite_sequence WHERE name='servicos'");

// 2. Prepara a inserção parametrizada (segura contra SQL Injection)
const inserir = db.prepare(
  "INSERT INTO servicos (nome, descricao, preco, duracao_minutos, categoria) VALUES (?, ?, ?, ?, ?)"
);

// 3. Insere os 2 serviços de demonstração
for (const item of EXEMPLOS) {
  inserir.run(
    item.nome,
    item.descricao,
    item.preco,
    item.duracao_minutos,
    item.categoria
  );
}

// 4. Confirmação no terminal
const { total } = db.prepare("SELECT COUNT(*) AS total FROM servicos").get();
console.log(`✅ Banco da clínica populado com sucesso! Total de registros: ${total}`);
