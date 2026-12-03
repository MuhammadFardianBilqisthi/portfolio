const HttpError = require('../utils/httpError');

// Pembatas request sederhana per IP, disimpan di memori.
// Cukup untuk satu instance server; untuk banyak instance gunakan Redis.
module.exports = function rateLimit({ windowMs, max, message }) {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const entry = hits.get(req.ip);

    if (!entry || now > entry.resetAt) {
      hits.set(req.ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', Math.ceil((entry.resetAt - now) / 1000));
      return next(new HttpError(429, message));
    }
    next();
  };
};
