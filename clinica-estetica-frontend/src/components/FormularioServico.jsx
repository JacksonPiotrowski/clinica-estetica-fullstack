import { useState, useEffect, useRef } from 'react';

export default function FormularioServico({ aoSalvar, servicoEmEdicao, aoCancelarEdicao }) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [duracaoMinutos, setDuracaoMinutos] = useState('');
  const [categoria, setCategoria] = useState('');
  const [errosCampos, setErrosCampos] = useState({});

  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);
  const precoRef = useRef(null);
  const duracaoRef = useRef(null);
  const categoriaRef = useRef(null);

  useEffect(() => {
    if (servicoEmEdicao) {
      setNome(servicoEmEdicao.nome || '');
      setDescricao(servicoEmEdicao.descricao || '');
      setPreco(servicoEmEdicao.preco || '');
      setDuracaoMinutos(servicoEmEdicao.duracao_minutos || '');
      setCategoria(servicoEmEdicao.categoria || '');
      setErrosCampos({});
      nomeRef.current?.focus();
    } else {
      limparCampos();
    }
  }, [servicoEmEdicao]);

  const limparCampos = () => {
    setNome(''); setDescricao(''); setPreco('');
    setDuracaoMinutos(''); setCategoria(''); setErrosCampos({});
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  const erros = {};

  const possuiLetras = /[a-zA-ZÀ-ÿ]/;
  const contemNumero = /\d/; // Regex para detectar qualquer número (0 a 9)

  // 1. Nome (valida tamanho, presença de letras E ausência de números)
  if (!nome.trim() || nome.trim().length < 3 || !possuiLetras.test(nome) || contemNumero.test(nome)) {
    erros.nome = 'O campo "nome" é obrigatório, deve ter no mínimo 3 letras enão pode ter números.';
  }

  // 2. Descrição (valida tamanho, texto E ausência de números)
  if (!descricao.trim() || descricao.trim().length < 5 || !possuiLetras.test(descricao) || contemNumero.test(descricao)) {
    erros.descricao = 'O campo "descricao" é obrigatório, deve ter no mínimo 5 letras e não pode ter números.';
  }

  // 3. Preço
  if (!preco || Number(preco) < 10) {
    erros.preco = 'O preço deve ser um valor numérico de no mínimo R$ 10,00.';
  }

  // 4. Duração
  if (!duracaoMinutos || Number(duracaoMinutos) < 15) {
    erros.duracao = 'A duração mínima deve ser de 15 minutos.';
  }

  // 5. Categoria (valida tamanho E ausência de números)
  if (!categoria.trim() || categoria.trim().length < 3 || !possuiLetras.test(categoria) || contemNumero.test(categoria)) {
    erros.categoria = 'A categoria deve ter no mínimo 3 letras e não pode ter números.';
  }

  setErrosCampos(erros);

  // Foco no primeiro campo que contiver erro
  if (erros.nome) return nomeRef.current?.focus();
  if (erros.descricao) return descricaoRef.current?.focus();
  if (erros.preco) return precoRef.current?.focus();
  if (erros.duracao) return duracaoRef.current?.focus();
  if (erros.categoria) return categoriaRef.current?.focus();

  // Envia os dados para a API e limpa os campos
  aoSalvar({ 
    nome, 
    descricao, 
    preco: Number(preco), 
    duracao_minutos: Number(duracaoMinutos), 
    categoria 
  });
  
  limparCampos();
};

  return (
    <section className="form-section">
      <h2>{servicoEmEdicao ? '✏️ Editar Serviço' : 'Cadastrar Novo Serviço'}</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <div className="campo-grupo">
          <input ref={nomeRef} type="text" placeholder="Nome do Serviço" value={nome} onChange={(e) => setNome(e.target.value)} />
          {errosCampos.nome && <span className="erro-texto">⚠️ {errosCampos.nome}</span>}
        </div>
        <div className="campo-grupo">
          <input ref={descricaoRef} type="text" placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          {errosCampos.descricao && <span className="erro-texto">⚠️ {errosCampos.descricao}</span>}
        </div>
        <div className="campo-grupo">
          <input ref={precoRef} type="number" placeholder="Preço (R$)" value={preco} onChange={(e) => setPreco(e.target.value)} min="0" />
          {errosCampos.preco && <span className="erro-texto">⚠️ {errosCampos.preco}</span>}
        </div>
        <div className="campo-grupo">
          <input ref={duracaoRef} type="number" placeholder="Duração (minutos)" value={duracaoMinutos} onChange={(e) => setDuracaoMinutos(e.target.value)} min="0" />
          {errosCampos.duracao && <span className="erro-texto">⚠️ {errosCampos.duracao}</span>}
        </div>
        <div className="campo-grupo">
          <input ref={categoriaRef} type="text" placeholder="Categoria (ex: Facial, Corporal)" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
          {errosCampos.categoria && <span className="erro-texto">⚠️ {errosCampos.categoria}</span>}
        </div>

        <div className="botoes-form">
          <button type="submit" className="btn-salvar">{servicoEmEdicao ? 'Atualizar Serviço' : 'Salvar Serviço'}</button>
          {servicoEmEdicao && (
            <button type="button" className="btn-cancelar" onClick={aoCancelarEdicao}>Cancelar Edição</button>
          )}
        </div>
      </form>
    </section>
  );
}