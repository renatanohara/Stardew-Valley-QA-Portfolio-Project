// Configuração e conexão com PostgreSQL
const { Pool } = require('pg');
require('dotenv').config();

// Criar pool de conexões
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'stardew_qa',
  password: process.env.DB_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
});

// Testar conexão ao iniciar
pool.on('connect', () => {
  console.log('✅ Conectado ao PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Erro inesperado no PostgreSQL:', err);
  process.exit(-1);
});

// Função helper para queries
const query = (text, params) => pool.query(text, params);

module.exports = {
  pool,
  query,
};