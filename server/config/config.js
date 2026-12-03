require('dotenv').config();

const local = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  dialect: 'postgres',
  logging: false,
};

module.exports = {
  development: local,
  test: { ...local, database: `${process.env.DB_NAME}_test` },
  production: {
    use_env_variable: 'DATABASE_URL',
    dialect: 'postgres',
    logging: false,
    // Postgres terkelola (Neon, dll.) mewajibkan SSL. DB_SSL=false hanya untuk uji mode production di lokal.
    dialectOptions: process.env.DB_SSL === 'false' ? {} : { ssl: { require: true, rejectUnauthorized: false } },
  },
};
