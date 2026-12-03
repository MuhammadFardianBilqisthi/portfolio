const { Skill } = require('../models');
const pick = require('../utils/pick');

const EDITABLE_FIELDS = ['name', 'category', 'icon', 'displayOrder'];

function cleanInput(body) {
  const input = pick(body || {}, EDITABLE_FIELDS);
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === 'string') input[key] = value.trim() || null;
  }
  if (input.category) input.category = input.category.toLowerCase();
  return input;
}

async function getAll(req, res, next) {
  try {
    const skills = await Skill.findAll({ order: [['displayOrder', 'ASC'], ['id', 'ASC']] });
    res.json({ data: skills });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const skill = await Skill.create(cleanInput(req.body));
    res.status(201).json({ data: skill });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const skill = await req.record.update(cleanInput(req.body));
    res.json({ data: skill });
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

module.exports = { getAll, create, update, remove };
