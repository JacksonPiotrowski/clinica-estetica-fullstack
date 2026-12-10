import { useState, useEffect } from 'react';
import './App.css';

// Importação dos 3 Componentes
import MensagemFeedback from './components/MensagemFeedback';
import FormularioServico from './components/FormularioServico';
import ListaServicos from './components/ListaServicos';

export default function App() {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [servicoEmEdicao, setServicoEmEdicao] = useState(null);

  // 1. Carregar lista de serviços (GET)
  const carregarServicos = async () => {
    try {
      setCarregando(true);
      const resposta = await fetch('http://localhost:3000/servicos');
      if (!resposta.ok) throw new Error('Falha ao buscar serviços.');
      const dados = await resposta.json();
      setServicos(dados);
    } catch (err) {
      console.error('Erro ao buscar serviços:', err);
      setErro('Não foi possível carregar os serviços da clínica.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarServicos();
  }, []);

  // 2. Salvar (POST) ou Atualizar (PUT) serviço
  const handleSalvar = async (dadosServico) => {
    setErro(null);
    const id = servicoEmEdicao?.id;
    const url = id ? `http://localhost:3000/servicos/${id}` : 'http://localhost:3000/servicos';
    const metodo = id ? 'PUT' : 'POST';

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosServico)
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro || dados.mensagem || 'Erro ao salvar serviço.');
        return;
      }

      setServicoEmEdicao(null);
      carregarServicos();
    } catch (err) {
      console.error('Erro na requisição:', err);
      setErro('Não foi possível se conectar ao servidor.');
    }
  };

  // 3. Remover serviço (DELETE)
  const handleRemover = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover este serviço?')) return;

    try {
      setErro(null);
      const resposta = await fetch(`http://localhost:3000/servicos/${id}`, {
        method: 'DELETE'
      });

      if (!resposta.ok) {
        const dados = await resposta.json();
        setErro(dados.erro || dados.mensagem || 'Erro ao remover serviço.');
        return;
      }

      if (servicoEmEdicao?.id === id) {
        setServicoEmEdicao(null);
      }

      carregarServicos();
    } catch (err) {
      console.error('Erro ao remover:', err);
      setErro('Não foi possível se conectar ao servidor para remover.');
    }
  };

  return (
    <div className="container">
      <h1>✨ Clínica de Estética — Gestão de Serviços</h1>

      {/* 1. Componente de Alertas / Carregamento */}
      <MensagemFeedback carregando={carregando} erro={erro} />

      {/* 2. Componente de Formulário com Validação e Focus */}
      <FormularioServico
        aoSalvar={handleSalvar}
        servicoEmEdicao={servicoEmEdicao}
        aoCancelarEdicao={() => setServicoEmEdicao(null)}
      />

      {/* 3. Componente de Listagem de Serviços */}
      <ListaServicos
        servicos={servicos}
        aoEditar={(servico) => {
          setServicoEmEdicao(servico);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        aoRemover={handleRemover}
      />
    </div>
  );
}