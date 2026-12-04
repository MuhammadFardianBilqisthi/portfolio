const HttpError = require('../utils/httpError');

function notFound(req, res, next) {
  next(new HttpError(404, `Endpoint ${req.method} ${req.originalUrl} not found`));
}

// Semua error dikirim dengan format: { error: { message, details? } }
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  let details = err.details;

  if (err.name === 'SequelizeValidationError') {
    status = 400;
    message = 'Invalid data';
    details = err.errors.map((e) => ({ field: e.path, message: e.message }));
  } else if (err.name === 'SequelizeUniqueConstraintError') {
    status = 409;
    message = 'Data already exists';
    details = err.errors.map((e) => ({ field: e.path, message: e.message }));
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Invalid or expired session, please log in again';
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON format';
  }

  if (status >= 500) {
    console.error(err);
    // Detail error server tidak dibocorkan ke client di production
    if (process.env.NODE_ENV === 'production') message = 'Internal server error';
  }

  res.status(status).json({ error: { message, ...(details && { details }) } });
}

module.exports = { notFound, errorHandler };
