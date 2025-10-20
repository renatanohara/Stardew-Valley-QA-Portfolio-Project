// Server Principal - Configuração e inicialização
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar configurações
const { swaggerUi, specs } = require('./swagger');
const { pool } = require('./config/database');

// Importar rotas
const cropRoutes = require('./routes/cropRoutes');

// Inicializar app
const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARES =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de log (opcional, para debug)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// ===== DOCUMENTAÇÃO SWAGGER =====
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "Stardew Valley API Docs"
}));

// ===== ROTAS =====

// Rota raiz - Informações da API
app.get('/', (req, res) => {
  res.json({
    message: '🌾 Stardew Valley Crops API',
    version: '1.0.0',
    documentation: `${req.protocol}://${req.get('host')}/api-docs`,
    endpoints: {
      crops: `${req.protocol}://${req.get('host')}/crops`,
      health: `${req.protocol}://${req.get('host')}/health`
    }
  });
});

// Health check
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ 
      status: 'OK', 
      database: 'Connected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'ERROR', 
      database: 'Disconnected',
      error: error.message 
    });
  }
});

// Rotas de crops
app.use('/crops', cropRoutes);

// ===== TRATAMENTO DE ERROS =====

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method
  });
});

// Erro geral
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    message: err.message 
  });
});

// ===== INICIAR SERVIDOR =====
app.listen(PORT, () => {
  console.log('\n🌾 =======================================');
  console.log('   Stardew Valley Crops API');
  console.log('=========================================');
  console.log(`🚀 Servidor:      http://localhost:${PORT}`);
  console.log(`📡 API:           http://localhost:${PORT}/crops`);
  console.log(`📚 Documentação:  http://localhost:${PORT}/api-docs`);
  console.log(`💚 Health Check:  http://localhost:${PORT}/health`);
  console.log('=========================================\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM recebido. Fechando servidor...');
  pool.end(() => {
    console.log('Pool de conexões encerrado');
    process.exit(0);
  });
});