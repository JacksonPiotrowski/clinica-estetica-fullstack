export default function ListaServicos({ servicos, aoEditar, aoRemover }) {
  if (servicos.length === 0) {
    return <p className="sem-servicos">Nenhum serviço cadastrado no momento.</p>;
  }

  return (
    <section className="lista-section">
      <h2>Serviços Disponíveis ({servicos.length})</h2>

      <div className="lista-servicos">
        {servicos.map((servico) => (
          <div key={servico.id} className="servico-card">
            <div className="card-header">
              <h3>
                {servico.nome}
                <span> ({servico.categoria})</span>
              </h3>
              
              <div className="acoes-card">
                <button 
                  className="btn-editar" 
                  onClick={() => aoEditar(servico)}
                  title="Editar serviço"
                >
                  ✏️ Editar
                </button>

                <button 
                  className="btn-remover" 
                  onClick={() => aoRemover(servico.id)}
                  title="Excluir serviço"
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>

            <p>{servico.descricao}</p>

            <p>
              <strong>Preço:</strong> R$ {servico.preco} |
              <strong> Duração:</strong> {servico.duracao_minutos} min
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}