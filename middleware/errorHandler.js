'use strict';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Runs when no route matched -> forwards a 404 to the error handler
function notFound(req, res, next) {
  next(new HttpError(404, `Cannot ${req.method} ${req.originalUrl}`));
}

// Centralised error handler (4 arguments = Express error middleware)
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';
  const message = status === 500 && isProd ? 'Internal Server Error' : err.message;

  if (status === 500) console.error(err);

  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(status).json({ error: message });
  }
  res.status(status).render(status === 404 ? '404' : 'error', { status, message, title: `Error ${status}` });
}

module.exports = { HttpError, notFound, errorHandler };
