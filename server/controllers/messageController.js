const { Message } = require('../models');
const pick = require('../utils/pick');

async function create(req, res, next) {
  try {
    const input = pick(req.body || {}, ['name', 'email', 'content']);
    for (const key of Object.keys(input)) input[key] = String(input[key]).trim();

    const message = await Message.create(input);
    res.status(201).json({ data: message });
  } catch (error) {
    next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const messages = await Message.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ data: messages });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await req.record.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

module.exports = { create, getAll, remove };
