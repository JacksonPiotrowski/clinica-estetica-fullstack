export default function MensagemFeedback({ carregando, erro }) {
  if (carregando) {
    return <p className="feedback">⌛ Carregando serviços...</p>;
  }

  if (erro) {
    return <div className="alerta-erro">⚠️ {erro}</div>;
  }

  return null;
}
