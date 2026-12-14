# 💄 Sistema de Gestão de Clínica de Estética — Full-Stack

Projeto desenvolvido para cadastrar e listar os procedimentos de uma clínica de estética. O sistema possui um Back-end em Node.js (com Express e banco SQLite) e um Front-end em React (com Vite).

![Demonstração do Sistema](./clinica-estetica-frontend/src/assets/print-sistema.png)

---

## 🚀 Como Rodar o Projeto

### 1. Rodar o Back-end
Abra o terminal na pasta do projeto e execute:
```bash
cd clinica-estetica-backend
npm install
npm run dev
```

O servidor rodará em http://localhost:3000.
2. Rodar o Front-end
Em uma nova janela/aba do terminal, execute:

```bash
cd clinica-estetica-frontend
npm install
npm run dev
```

O sistema abrirá no navegador em http://localhost:5173.
📌 Rotas da API (Endpoints)

    GET /servicos — Lista todos os serviços cadastrados
    GET /servicos/:id — Busca um serviço específico pelo ID
    POST /servicos — Cadastra um novo serviço
    PATCH /servicos/:id — Atualiza os dados de um serviço
    DELETE /servicos/:id — Remove um serviço

🛠️ Decisões Técnicas

    Desacoplamento: O Front-end em React conversa com o Back-end via Fetch API.
    Organização em Camadas: No back-end, o código foi dividido em routes, controllers, services e repositories para manter o código limpo.
    Persistência de Dados: Banco de dados SQLite (clinica.db) para manter os registros salvos após fechar o servidor.

