const { Project } = require('../models');
const pick = require('../utils/pick');

const EDITABLE_FIELDS = [
  'title', 'summary', 'description', 'techStack', 'imageUrl', 'demoUrl', 'repoUrl',
  'problem', 'solution', 'role', 'result', 'displayOrder',
];

// Field opsional yang dikirim sebagai string kosong disimpan sebagai null
function cleanInput(body) {
  const input = pick(body || {}, EDITABLE_FIELDS);
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === 'string') input[key] = value.trim() || null;
  }
  if (Array.isArray(input.techStack)) {
    input.techStack = input.techStack.map((tech) => String(tech).trim()).filter(Boolean);
  }
  return input;
}

async function getAll(req, res, next) {
  try {
    const projects = await Project.findAll({ order: [['displayOrder', 'ASC'], ['id', 'ASC']] });
    res.json({ data: projects });
  } catch (error) {
    next(error);
  }
}

function getOne(req, res) {
  res.json({ data: req.record });
}

async function create(req, res, next) {
  try {
    const project = await Project.create(cleanInput(req.body));
    res.status(201).json({ data: project });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const project = await req.record.update(cleanInput(req.body));
    res.json({ data: project });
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

module.exports = { getAll, getOne, create, update, remove };
