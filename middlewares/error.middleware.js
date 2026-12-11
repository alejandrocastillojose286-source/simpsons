function notFoundMiddleware(req, res, next) {
  const error = new Error(`Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

function errorMiddleware(error, req, res, _next) {
  const status = Number.isInteger(error.status) ? error.status : 500;

  if (status >= 500) {
    console.error(error);
  }

  if (req.path.startsWith('/api/')) {
    return res.status(status).json({ error: status === 404 ? 'Ruta no encontrada' : 'Error interno del servidor' });
  }

  return res.status(status).type('text').send(status === 404 ? 'Página no encontrada' : 'Error interno del servidor');
}

module.exports = { notFoundMiddleware, errorMiddleware };
