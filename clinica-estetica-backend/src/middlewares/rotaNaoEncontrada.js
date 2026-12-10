// Middleware para capturar requisições em rotas/URLs que não existem na API
export function rotaNaoEncontrada(req, res, next) {
  return res.status(404).json({
    erro: `A rota ${req.originalUrl} não foi encontrada no servidor.`
  });
}
