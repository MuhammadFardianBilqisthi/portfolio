const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();
app.disable('x-powered-by');

// Di balik proxy hosting (Render, Railway, dll.) agar req.ip berisi IP asli pengunjung
app.set('trust proxy', 1);

const allowedOrigins = (process.env.CLIENT_URL || '').split(',').map((url) => url.trim());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '100kb' }));

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

app.use(routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
