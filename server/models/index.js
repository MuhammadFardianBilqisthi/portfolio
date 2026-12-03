const { Sequelize } = require('sequelize');
const config = require('../config/config')[process.env.NODE_ENV || 'development'];

const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(config.database, config.username, config.password, config);

const Admin = require('./admin')(sequelize);
const Project = require('./project')(sequelize);
const Skill = require('./skill')(sequelize);
const Message = require('./message')(sequelize);

module.exports = { sequelize, Sequelize, Admin, Project, Skill, Message };
