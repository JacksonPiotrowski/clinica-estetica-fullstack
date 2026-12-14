// Camada de repositório - Acesso e consultas ao banco de dados SQLite
import { db } from '../banco/conexao.js';


function paraObjeto(linha) {
  if (!linha) return null;
  return {
    id: linha.id,
    nome: linha.nome,
    descricao: linha.descricao,
    preco: linha.preco,
    duracao_minutos: linha.duracao_minutos,
    categoria: linha.categoria
  };
}

export const servicoRepository = {
  // 1. Listar todos os serviços
  listarTodos() {
    const lista = db.prepare("SELECT * FROM servicos").all();
    return lista.map(paraObjeto);
  },

  // 2. Buscar serviço por ID
  buscarPorId(id) {
    const item = db.prepare("SELECT * FROM servicos WHERE id = ?").get(id);
    return paraObjeto(item);
  },

  // 3. Buscar serviço por Nome
  buscarPorNome(nome) {
    const item = db
      .prepare("SELECT * FROM servicos WHERE LOWER(nome) = LOWER(?)")
      .get(nome.trim());
    return paraObjeto(item);
  },

  // 4. Criar novo serviço
  criar(dados) {
    console.log("Dados recebidos:", dados);
    const { nome, descricao, preco, duracao_minutos, categoria } = dados;

    const resultado = db
      .prepare("INSERT INTO servicos (nome, descricao, preco, duracao_minutos, categoria) VALUES (?, ?, ?, ?, ?)")
      .run(nome, descricao, preco, duracao_minutos, categoria);

     return resultado.lastInsertRowid;
  },

  // 5. Atualizar serviço dinamicamente
  atualizar(id, mudanca) {
    const colunas = [];
    const valores = [];

    if (mudanca.nome !== undefined) {
      colunas.push("nome = ?");
      valores.push(mudanca.nome);
    }
    if (mudanca.descricao !== undefined) {
      colunas.push("descricao = ?");
      valores.push(mudanca.descricao);
    }
    if (mudanca.preco !== undefined) {
      colunas.push("preco = ?");
      valores.push(mudanca.preco);
    }
    if (mudanca.duracao_minutos !== undefined) {
      colunas.push("duracao_minutos = ?");
      valores.push(mudanca.duracao_minutos);
    }
    if (mudanca.categoria !== undefined) {
      colunas.push("categoria = ?");
      valores.push(mudanca.categoria);
    }

    if (colunas.length === 0) {
      return null;
    }

    valores.push(id);

    const resultado = db
      .prepare(`UPDATE servicos SET ${colunas.join(", ")} WHERE id = ?`)
      .run(...valores);

    return resultado.changes > 0;
  },

  // 6. Remover serviço pelo ID
  remover(id) {
    const resultado = db.prepare("DELETE FROM servicos WHERE id = ?").run(id);
    return resultado.changes > 0;
  }
};
